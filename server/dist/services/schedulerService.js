import cron from "node-cron";
import { Account } from "../models/Account.js";
import { Post } from "../models/Post.js";
import getZernio from "../config/Zernio.js";
import { ActivityLog } from "../models/ActivityLog.js";
import { ensureUserAccountIsolation } from "./zernioProfileService.js";
const STALE_PUBLISHING_MS = 2 * 60 * 1000;
const inFlightUserSyncs = new Map();
export const findConnectedZernioAccounts = async (userId, platforms) => {
    await ensureUserAccountIsolation(userId);
    const accounts = await Account.find({
        user: userId,
        platform: { $in: platforms },
        status: "connected",
        zernioAccountId: { $exists: true, $nin: [null, ""] },
    }).lean();
    return accounts.map((acc) => ({
        platform: acc.platform,
        zernioAccountId: acc.zernioAccountId,
    }));
};
export const buildZernioPostBody = ({ content, accounts, mediaUrl, mediaType, scheduledFor, publishNow, }) => ({
    content,
    ...(publishNow ? { publishNow: true } : {}),
    ...(scheduledFor && !publishNow ? { scheduledFor: scheduledFor.toISOString() } : {}),
    ...(mediaUrl
        ? {
            mediaItems: [
                {
                    type: mediaType || "image",
                    url: mediaUrl,
                },
            ],
        }
        : {}),
    platforms: accounts.map((acc) => ({
        platform: acc.platform,
        accountId: acc.zernioAccountId,
    })),
});
export const extractZernioFailureMessage = (payload, fallback = "Zernio failed to publish post") => {
    const errObj = payload?.error;
    if (errObj) {
        if (typeof errObj === "string")
            return errObj;
        return errObj?.error || errObj?.message || JSON.stringify(errObj);
    }
    const platformResults = payload?.platformResults;
    if (Array.isArray(platformResults)) {
        const failedPlatform = platformResults.find((item) => item?.error);
        if (failedPlatform?.error)
            return failedPlatform.error;
    }
    const postPlatforms = payload?.platforms;
    if (Array.isArray(postPlatforms)) {
        const failedTarget = postPlatforms.find((item) => item?.errorMessage);
        if (failedTarget?.errorMessage)
            return failedTarget.errorMessage;
    }
    return payload?.message || fallback;
};
export const recordPublishedActivity = async (userId, postId, platforms) => {
    const existing = await ActivityLog.exists({
        relatedPost: postId,
        actionType: "POST_PUBLISHED",
    });
    if (existing)
        return;
    await ActivityLog.create({
        user: userId,
        actionType: "POST_PUBLISHED",
        description: `Published post to ${platforms.join(", ")}`,
        relatedPost: postId,
    });
};
const syncRemoteZernioPost = async (post) => {
    const zernio = getZernio();
    const response = await zernio.posts.getPost({
        path: { postId: post.zernioPostId },
    });
    if (response.error) {
        const statusCode = response.response?.status;
        const errMsg = extractZernioFailureMessage(response);
        // If Zernio no longer has the post (404), fall back to direct publish on next attempt
        if (statusCode === 404) {
            post.zernioPostId = undefined;
            post.status = "scheduled";
            await post.save();
            return "skipped";
        }
        throw new Error(`Zernio status check error: ${errMsg}`);
    }
    const remotePost = response.data?.post || response.data;
    if (!remotePost) {
        post.status = "scheduled";
        await post.save();
        return "skipped";
    }
    if (remotePost.status === "published" || remotePost.status === "partial") {
        const publishedPlatforms = Array.isArray(remotePost.platforms)
            ? remotePost.platforms
                .filter((p) => !p?.status || p.status === "published")
                .map((p) => p.platform)
                .filter(Boolean)
            : [];
        post.status = "published";
        post.errorMessage = undefined;
        await post.save();
        await recordPublishedActivity(post.user, post._id, publishedPlatforms.length > 0 ? publishedPlatforms : post.platforms);
        return "published";
    }
    if (remotePost.status === "failed" || remotePost.status === "cancelled") {
        post.status = "failed";
        post.errorMessage = extractZernioFailureMessage(remotePost, `Post ${remotePost.status} on Zernio`);
        await post.save();
        return "failed";
    }
    // Still scheduled or publishing on Zernio; keep as scheduled for the next check
    post.status = "scheduled";
    await post.save();
    return "skipped";
};
const publishPostDirectly = async (post) => {
    const accounts = await findConnectedZernioAccounts(post.user, post.platforms);
    if (accounts.length === 0) {
        console.log(`No connected Zernio accounts found for post ${post._id}`);
        post.status = "scheduled";
        await post.save();
        return "skipped";
    }
    const payload = buildZernioPostBody({
        content: post.content,
        accounts,
        mediaUrl: post.mediaUrl,
        mediaType: post.mediaType,
        publishNow: true,
    });
    console.log(`Publishing post ${post._id} to Zernio with media: ${post.mediaUrl || "none"}`);
    const zernio = getZernio();
    const response = await zernio.posts.createPost({
        body: payload,
    });
    if (response.error) {
        throw new Error(`Zernio API error: ${extractZernioFailureMessage(response)}`);
    }
    const publishedPost = response.data?.post || response.data;
    if (!publishedPost) {
        throw new Error("Failed to get post object from Zernio response");
    }
    const remoteId = publishedPost._id || publishedPost.id;
    if (remoteId) {
        post.zernioPostId = remoteId;
    }
    if (publishedPost.status === "failed") {
        throw new Error(extractZernioFailureMessage(response.data, extractZernioFailureMessage(publishedPost)));
    }
    console.log(`Zernio post created: ${remoteId}`);
    post.status = "published";
    post.errorMessage = undefined;
    await post.save();
    await recordPublishedActivity(post.user, post._id, accounts.map((a) => a.platform));
    return "published";
};
export const processScheduledPosts = async (userId) => {
    const now = new Date();
    const staleThreshold = new Date(now.getTime() - STALE_PUBLISHING_MS);
    const userFilter = userId ? { user: userId } : {};
    // Recover posts left in "publishing" by an interrupted/timed-out serverless invocation
    await Post.updateMany({
        ...userFilter,
        status: "publishing",
        updatedAt: { $lte: staleThreshold },
    }, { $set: { status: "scheduled" } });
    const candidates = await Post.find({
        ...userFilter,
        status: "scheduled",
        scheduledFor: { $lte: now },
    }).select("_id");
    let published = 0;
    let failed = 0;
    let skipped = 0;
    for (const candidate of candidates) {
        // Atomically claim the post so concurrent runs cannot double-publish
        const post = await Post.findOneAndUpdate({ _id: candidate._id, status: "scheduled" }, { $set: { status: "publishing" } }, { returnDocument: "after" });
        if (!post) {
            skipped += 1;
            continue;
        }
        try {
            const outcome = post.zernioPostId
                ? await syncRemoteZernioPost(post)
                : await publishPostDirectly(post);
            if (outcome === "published")
                published += 1;
            else if (outcome === "failed")
                failed += 1;
            else
                skipped += 1;
        }
        catch (err) {
            const errMsg = err?.response?.data?.message || err?.message || String(err);
            console.error(`Failed to publish post ${post._id}:`, err?.response?.data || errMsg);
            // If we already scheduled this post on Zernio, keep it scheduled when status sync transiently fails
            if (post.zernioPostId) {
                post.status = "scheduled";
                await post.save();
                skipped += 1;
            }
            else {
                post.status = "failed";
                post.errorMessage = errMsg;
                await post.save();
                failed += 1;
            }
        }
    }
    if (candidates.length > 0) {
        console.log(`Evaluated ${candidates.length} posts at ${now.toISOString()} (published=${published}, failed=${failed}, skipped=${skipped})`);
    }
    return {
        evaluated: candidates.length,
        published,
        failed,
        skipped,
    };
};
/**
 * Synchronizes due scheduled posts for a single user on demand (serverless-safe).
 */
export const syncUserDuePosts = async (userId) => {
    const key = String(userId);
    const existingPromise = inFlightUserSyncs.get(key);
    if (existingPromise) {
        await existingPromise;
        return;
    }
    const now = new Date();
    const staleThreshold = new Date(now.getTime() - STALE_PUBLISHING_MS);
    const hasDuePosts = await Post.exists({
        user: userId,
        $or: [
            { status: "scheduled", scheduledFor: { $lte: now } },
            { status: "publishing", updatedAt: { $lte: staleThreshold } },
        ],
    });
    if (!hasDuePosts)
        return;
    const runPromise = processScheduledPosts(userId).finally(() => {
        inFlightUserSyncs.delete(key);
    });
    inFlightUserSyncs.set(key, runPromise);
    await runPromise;
};
export const initScheduler = () => {
    let isRunning = false;
    cron.schedule("* * * * *", async () => {
        if (isRunning)
            return;
        isRunning = true;
        try {
            await processScheduledPosts();
        }
        catch (error) {
            console.error("Error in scheduler:", error);
        }
        finally {
            isRunning = false;
        }
    });
    console.log("Scheduler service initialized.");
};
