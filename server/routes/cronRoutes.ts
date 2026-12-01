import crypto from "crypto";
import express, { Request, Response } from "express";
import connectDB from "../config/db.js";
import { processScheduledPosts } from "../services/schedulerService.js";

const cronRouter = express.Router();

const isAuthorizedCronRequest = (req: Request): boolean => {
    const cronSecret = process.env.CRON_SECRET?.trim();
    const isProduction =
        process.env.NODE_ENV === "production" || Boolean(process.env.VERCEL);

    if (!cronSecret) {
        return !isProduction;
    }

    const authHeader = req.headers.authorization || "";
    const expected = `Bearer ${cronSecret}`;
    const actualBuf = Buffer.from(authHeader);
    const expectedBuf = Buffer.from(expected);

    if (actualBuf.length !== expectedBuf.length) {
        return false;
    }

    return crypto.timingSafeEqual(actualBuf, expectedBuf);
};

const handlePublishPosts = async (req: Request, res: Response): Promise<void> => {
    const cronSecret = process.env.CRON_SECRET?.trim();
    const isProduction =
        process.env.NODE_ENV === "production" || Boolean(process.env.VERCEL);

    if (isProduction && !cronSecret) {
        res.status(503).json({
            message: "CRON_SECRET environment variable is not configured",
        });
        return;
    }

    if (!isAuthorizedCronRequest(req)) {
        res.status(401).json({ message: "Unauthorized" });
        return;
    }

    try {
        await connectDB();
        const result = await processScheduledPosts();
        res.status(200).json({
            success: true,
            ...result,
            timestamp: new Date().toISOString(),
        });
    } catch (error: any) {
        console.error("Cron publish-posts failed:", error);
        res.status(500).json({
            success: false,
            message: error?.message || "Failed to process scheduled posts",
        });
    }
};

cronRouter.get("/publish-posts", handlePublishPosts);
cronRouter.post("/publish-posts", handlePublishPosts);

export default cronRouter;
