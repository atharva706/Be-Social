import "dotenv/config";
import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import connectDB from "./config/db.js";
import authRouter from "./routes/authRoutes.js";
import socialAuthRouter from "./routes/socialAuthRoutes.js";
import accountRouter from "./routes/accountRoutes.js";
import postRouter from "./routes/postRoutes.js";
import activityRouter from "./routes/activityRoutes.js";
import { initScheduler } from "./services/schedulerService.js";

const app = express();

// Trust first proxy when deployed behind a reverse proxy for rate limiting and secure cookies
if (process.env.NODE_ENV === "production") {
    app.set("trust proxy", 1);
}

// Database connection
await connectDB();

// Middleware
const allowedOrigin = (process.env.CLIENT_URL || "http://localhost:5173").trim();
app.use(
    cors({
        origin: allowedOrigin,
        credentials: true,
        methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

const port = process.env.PORT || 3001;

app.get("/", (_req: Request, res: Response) => {
    res.send("Server is Live!");
});

app.get("/ping", (_req: Request, res: Response) => {
    console.log("PING received");
    res.send("pong");
});

app.use("/api/auth", authRouter);
app.use("/api/oauth", socialAuthRouter);
app.use("/api/accounts", accountRouter);
app.use("/api/posts", postRouter);
app.use("/api/activity", activityRouter);

// Initialize scheduler
initScheduler();

// Global error handler
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    console.error(err);
    const status = err?.statusCode || err?.status || 500;
    res.status(status).json({
        message: err?.response?.data?.message || err?.message || "Internal server error",
    });
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});

export default app;