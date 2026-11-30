import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { User } from "../models/User.js";
import { AUTH_COOKIE_NAME, getJwtSecret } from "../utils/authUtils.js";

export interface AuthRequest extends Request {
    user?: any;
}

interface DecodedToken {
    id: string;
    tokenVersion?: number;
}

const extractToken = (req: Request): string | null => {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
        const bearerToken = authHeader.slice(7).trim();
        if (bearerToken) return bearerToken;
    }

    const cookieToken = req.cookies?.[AUTH_COOKIE_NAME];
    if (typeof cookieToken === "string" && cookieToken.trim()) {
        return cookieToken.trim();
    }

    return null;
};

export const protect = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
): Promise<void> => {
    const token = extractToken(req);

    if (!token) {
        res.status(401).json({ message: "Not authorized, no authentication token" });
        return;
    }

    try {
        const decoded = jwt.verify(token, getJwtSecret()) as DecodedToken;
        const user = await User.findById(decoded.id).select("-password +tokenVersion");

        if (!user) {
            res.status(401).json({ message: "Not authorized, user not found" });
            return;
        }

        if (
            typeof decoded.tokenVersion === "number" &&
            decoded.tokenVersion !== user.tokenVersion
        ) {
            res.status(401).json({
                message: "Session has been invalidated. Please sign in again.",
            });
            return;
        }

        if (!user.isEmailVerified) {
            res.status(403).json({
                message: "Please verify your email address before accessing this resource.",
            });
            return;
        }

        req.user = user;
        next();
    } catch (error: any) {
        if (error?.name === "TokenExpiredError") {
            res.status(401).json({ message: "Session expired. Please sign in again." });
            return;
        }
        res.status(401).json({ message: "Not authorized, invalid token" });
    }
};
