import cron from 'node-cron';
import { Account } from '../models/Account.js';
import { Post } from '../models/Post.js';
import getZernio from '../config/Zernio.js';
import { ActivityLog } from '../models/ActivityLog.js';
export const initScheduler = () => {
    let isRunning = false;
    cron.schedule("* * * * *", async () => {
        if (isRunning)
            return;
        isRunning = true;
        try {
            const now = new Date();
            const postToPublish = await Post.find({ status: "scheduled", scheduledFor: { $lte: now } });
            for (const post of postToPublish) {
                try {
                    const accounts = await Account.find({
                        user: post.user,
                        platform: { $in: post.platforms },
                        status: "connected",
                        zernioAccountId: { $exists: true, $nin: [null, ""] }
                    });
                    if (accounts.length === 0) {
                        console.log(`No connected Zernio accounts found for post ${post._id}`);
                        continue;
                    }
                    const zernioPlatforms = accounts.map((acc) => ({
                        platform: acc.platform,
                        accountId: acc.zernioAccountId
                    }));
                    const payload = {
                        content: post.content,
                        publishNow: true,
                        ...(post.mediaUrl ? {
                            mediaItems: [{
                                    type: post.mediaType || "image",
                                    url: post.mediaUrl
                                }]
                        } : {}),
                        platforms: zernioPlatforms,
                    };
                    console.log(`Publishing post ${post._id} to Zernio with media: ${post.mediaUrl || "none"}`);
                    const zernio = getZernio();
                    const response = await zernio.posts.createPost({
                        body: payload
                    });
                    if (response.error) {
                        const errObj = response.error;
                        const errMsg = errObj?.error || errObj?.message || JSON.stringify(errObj);
                        throw new Error(`Zernio API error: ${errMsg}`);
                    }
                    const publishedPost = response.data?.post || response.data;
                    if (!publishedPost) {
                        throw new Error("Failed to get post object from Zernio response");
                    }
                    console.log(`Zernio post created: ${publishedPost._id || publishedPost.id}`);
                    post.status = 'published';
                    await post.save();
                    await ActivityLog.create({
                        user: post.user,
                        actionType: "POST_PUBLISHED",
                        description: `Published post to ${accounts.map((a) => a.platform).join(", ")}`,
                        relatedPost: post._id,
                    });
                }
                catch (err) {
                    console.error(`Failed to publish post ${post._id} :`, err?.response?.data || err?.message);
                    post.status = 'failed';
                    await post.save();
                }
            }
            if (postToPublish.length > 0) {
                console.log(`Evaluated ${postToPublish.length} posts at ${now.toISOString()}`);
            }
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
