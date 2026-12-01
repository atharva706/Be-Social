import cron from "node-cron";
import { Account } from "../models/Account.js";
import { Post } from "../models/Post.js";
import getZernio from "../config/Zernio.js";
import { ActivityLog } from "../models/ActivityLog.js";

export interface SchedulerRunResult {
    evaluated: number;
    published: number;
    failed: number;
    skipped: number;
}

export const processScheduledPosts = async (): Promise<SchedulerRunResult> => {
    const now = new Date();
    const candidates = await Post.find({
        status: "scheduled",
        scheduledFor: { $lte: now },
    }).select("_id");

    let published = 0;
    let failed = 0;
    let skipped = 0;

    for (const candidate of candidates) {
        // Atomically claim the post so concurrent cron runs cannot double-publish
        const post = await Post.findOneAndUpdate(
            { _id: candidate._id, status: "scheduled" },
            { $set: { status: "publishing" } },
            { returnDocument: "after" }
        );

        if (!post) {
            skipped += 1;
            continue;
        }

        try {
            const accounts = await Account.find({
                user: post.user,
                platform: { $in: post.platforms },
                status: "connected",
                zernioAccountId: { $exists: true, $nin: [null, ""] },
            });

            if (accounts.length === 0) {
                console.log(`No connected Zernio accounts found for post ${post._id}`);
                post.status = "scheduled";
                await post.save();
                skipped += 1;
                continue;
            }

            const zernioPlatforms = accounts.map((acc) => ({
                platform: acc.platform as any,
                accountId: acc.zernioAccountId!,
            }));

            const payload = {
                content: post.content,
                publishNow: true,
                ...(post.mediaUrl
                    ? {
                          mediaItems: [
                              {
                                  type: post.mediaType || "image",
                                  url: post.mediaUrl,
                              },
                          ],
                      }
                    : {}),
                platforms: zernioPlatforms,
            };

            console.log(
                `Publishing post ${post._id} to Zernio with media: ${post.mediaUrl || "none"}`
            );

            const zernio = getZernio();
            const response = await zernio.posts.createPost({
                body: payload as any,
            });

            if ((response as any).error) {
                const errObj = (response as any).error;
                const errMsg = errObj?.error || errObj?.message || JSON.stringify(errObj);
                throw new Error(`Zernio API error: ${errMsg}`);
            }

            const publishedPost = (response.data as any)?.post || response.data;

            if (!publishedPost) {
                throw new Error("Failed to get post object from Zernio response");
            }

            console.log(`Zernio post created: ${publishedPost._id || publishedPost.id}`);

            post.status = "published";
            await post.save();

            await ActivityLog.create({
                user: post.user,
                actionType: "POST_PUBLISHED",
                description: `Published post to ${accounts.map((a) => a.platform).join(", ")}`,
                relatedPost: post._id,
            });

            published += 1;
        } catch (err: any) {
            console.error(
                `Failed to publish post ${post._id}:`,
                err?.response?.data || err?.message || err
            );
            post.status = "failed";
            await post.save();
            failed += 1;
        }
    }

    if (candidates.length > 0) {
        console.log(
            `Evaluated ${candidates.length} posts at ${now.toISOString()} (published=${published}, failed=${failed}, skipped=${skipped})`
        );
    }

    return {
        evaluated: candidates.length,
        published,
        failed,
        skipped,
    };
};

export const initScheduler = () => {
    let isRunning = false;

    cron.schedule("* * * * *", async () => {
        if (isRunning) return;
        isRunning = true;
        try {
            await processScheduledPosts();
        } catch (error) {
            console.error("Error in scheduler:", error);
        } finally {
            isRunning = false;
        }
    });

    console.log("Scheduler service initialized.");
};
