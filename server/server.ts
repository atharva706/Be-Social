import "dotenv/config";
import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import mongoose from "mongoose";
import multer from "multer";

import connectDB from "./config/db.js";

import authRouter from "./routes/authRoutes.js";
import socialAuthRouter from "./routes/socialAuthRoutes.js";
import accountRouter from "./routes/accountRoutes.js";
import postRouter from "./routes/postRoutes.js";
import activityRouter from "./routes/activityRoutes.js";
import cronRouter from "./routes/cronRoutes.js";

import { initScheduler } from "./services/schedulerService.js";
import { getAllowedClientOrigins } from "./utils/authUtils.js";

const app = express();

const isProduction =
    process.env.NODE_ENV === "production" || Boolean(process.env.VERCEL);

app.disable("x-powered-by");

// Trust first proxy when deployed behind a reverse proxy for rate limiting and secure cookies
if (isProduction) {
    app.set("trust proxy", 1);
}

// Basic security headers
app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "DENY");
    res.setHeader("Referrer-Policy", "no-referrer");
    next();
});

// CORS configuration supporting single or comma-separated origins without trailing slashes
const allowedOrigins = getAllowedClientOrigins();
app.use(
    cors({
        origin: (origin, callback) => {
            if (!origin) {
                callback(null, true);
                return;
            }
            const normalizedOrigin = origin.replace(/\/+$/, "");
            if (allowedOrigins.includes(normalizedOrigin)) {
                callback(null, true);
                return;
            }
            const corsError = new Error(
                `Origin ${origin} is not allowed by CORS`
            ) as Error & { statusCode?: number };
            corsError.statusCode = 403;
            callback(corsError);
        },
        credentials: true,
        methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));
app.use(cookieParser());

const port = process.env.PORT || 3001;

app.get("/", (_req: Request, res: Response) => {
    res.send("Server is Live!");
});

app.get("/ping", (_req: Request, res: Response) => {
    res.send("pong");
});

app.get("/api/health", (_req: Request, res: Response) => {
    const dbStates: Record<number, string> = {
        0: "disconnected",
        1: "connected",
        2: "connecting",
        3: "disconnecting",
    };

    res.status(200).json({
        status: "ok",
        database: dbStates[mongoose.connection.readyState] || "unknown",
        timestamp: new Date().toISOString(),
    });
});

app.use("/api/cron", cronRouter);

// Ensure MongoDB connection is established on serverless cold starts / warm retries
app.use("/api", async (_req: Request, _res: Response, next: NextFunction) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        next(error);
    }
});

app.use("/api/auth", authRouter);
app.use("/api/oauth", socialAuthRouter);
app.use("/api/accounts", accountRouter);
app.use("/api/posts", postRouter);
app.use("/api/activity", activityRouter);

// 404 handler for unmatched routes
app.use((req: Request, res: Response) => {
    res.status(404).json({
        message: `Route not found: ${req.method} ${req.originalUrl}`,
    });
});

// Global error handler
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    console.error(err);

    if (err instanceof multer.MulterError) {
        const status = err.code === "LIMIT_FILE_SIZE" ? 413 : 400;
        const message =
            err.code === "LIMIT_FILE_SIZE"
                ? "Uploaded file is too large"
                : err.message;
        res.status(status).json({ message });
        return;
    }

    if (
        err instanceof SyntaxError &&
        (err as { status?: number }).status === 400 &&
        "body" in err
    ) {
        res.status(400).json({ message: "Invalid JSON payload" });
        return;
    }

    const status = err?.statusCode || err?.status || 500;
    const message =
        isProduction && status >= 500
            ? "Internal server error"
            : err?.response?.data?.message || err?.message || "Internal server error";

    res.status(status).json({ message });
});

const startLocalServer = async (): Promise<void> => {
    try {
        await connectDB();
    } catch (error) {
        console.error("Initial MongoDB connection failed:", error);
    }

    // Use in-process node-cron only in non-serverless environments
    initScheduler();

    app.listen(port, () => {
        console.log(`Server is running at http://localhost:${port}`);
    });
};

if (!process.env.VERCEL) {
    void startLocalServer();
}

export default app;