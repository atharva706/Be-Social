import crypto from "crypto";
import { CookieOptions, Response } from "express";
import jwt, { SignOptions } from "jsonwebtoken";

export const AUTH_COOKIE_NAME = "token";
export const OTP_EXPIRY_MS = 5 * 60 * 1000; // 5 minutes
export const OTP_RESEND_COOLDOWN_MS = 60 * 1000; // 60 seconds
export const MAX_OTP_ATTEMPTS = 5;
export const RESET_TOKEN_EXPIRY_MS = 15 * 60 * 1000; // 15 minutes
const AUTH_COOKIE_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const getJwtSecret = (): string => {
    const secret = (process.env.JWT_SECRET || process.env.JWT_SECRETE || "").trim();
    if (!secret) {
        throw new Error("JWT_SECRET environment variable is not configured");
    }
    return secret;
};

export const normalizeEmail = (email: unknown): string => {
    return typeof email === "string" ? email.trim().toLowerCase() : "";
};

export const sanitizeName = (name: unknown): string => {
    return typeof name === "string" ? name.trim().replace(/\s+/g, " ") : "";
};

export const isValidEmail = (email: string): boolean => {
    return email.length <= 254 && EMAIL_REGEX.test(email);
};

export const validatePasswordStrength = (
    password: unknown
): { valid: boolean; message?: string } => {
    if (typeof password !== "string" || !password) {
        return { valid: false, message: "Password is required" };
    }
    if (password.length < 8) {
        return { valid: false, message: "Password must be at least 8 characters long" };
    }
    if (password.length > 128) {
        return { valid: false, message: "Password cannot exceed 128 characters" };
    }
    if (!/[A-Z]/.test(password)) {
        return { valid: false, message: "Password must contain at least one uppercase letter" };
    }
    if (!/[a-z]/.test(password)) {
        return { valid: false, message: "Password must contain at least one lowercase letter" };
    }
    if (!/\d/.test(password)) {
        return { valid: false, message: "Password must contain at least one number" };
    }
    if (!/[^A-Za-z0-9]/.test(password)) {
        return { valid: false, message: "Password must contain at least one special character" };
    }
    return { valid: true };
};

export const generateOTP = (): string => {
    return crypto.randomInt(100000, 1000000).toString();
};

export const hashOTP = (otp: string): string => {
    return crypto.createHmac("sha256", getJwtSecret()).update(otp).digest("hex");
};

export const verifyOTPHash = (otp: string, expectedHash: string): boolean => {
    const actualHash = hashOTP(otp);
    const actualBuf = Buffer.from(actualHash, "hex");
    const expectedBuf = Buffer.from(expectedHash, "hex");
    if (actualBuf.length !== expectedBuf.length) {
        return false;
    }
    return crypto.timingSafeEqual(actualBuf, expectedBuf);
};

export const hashResetToken = (token: string): string => {
    return crypto.createHash("sha256").update(token).digest("hex");
};

export const generateResetToken = (): { rawToken: string; hashedToken: string } => {
    const rawToken = crypto.randomBytes(32).toString("hex");
    const hashedToken = hashResetToken(rawToken);
    return { rawToken, hashedToken };
};

export const signAuthToken = (userId: string, tokenVersion: number): string => {
    const expiresIn = (process.env.JWT_EXPIRES_IN || "7d") as SignOptions["expiresIn"];
    return jwt.sign({ id: userId, tokenVersion }, getJwtSecret(), { expiresIn });
};

export const getAllowedClientOrigins = (): string[] => {
    const raw = (process.env.CLIENT_URL || "http://localhost:5173").trim();
    const origins = raw
        .split(",")
        .map((url) => url.trim().replace(/\/+$/, ""))
        .filter(Boolean);

    return origins.length > 0 ? origins : ["http://localhost:5173"];
};

export const getPrimaryClientUrl = (): string => {
    return getAllowedClientOrigins()[0];
};

export const getAuthCookieOptions = (): CookieOptions => {
    const clientUrl = getPrimaryClientUrl();
    const isProductionRuntime =
        process.env.NODE_ENV === "production" || Boolean(process.env.VERCEL);
    const isHttpsProduction = isProductionRuntime && clientUrl.startsWith("https://");

    return {
        httpOnly: true,
        secure: isHttpsProduction,
        sameSite: isHttpsProduction ? "none" : "lax",
        path: "/",
        maxAge: AUTH_COOKIE_MAX_AGE_MS,
    };
};

export const setAuthCookie = (res: Response, token: string): void => {
    res.cookie(AUTH_COOKIE_NAME, token, getAuthCookieOptions());
};

export const clearAuthCookie = (res: Response): void => {
    const { maxAge: _maxAge, ...clearOptions } = getAuthCookieOptions();
    res.clearCookie(AUTH_COOKIE_NAME, clearOptions);
};
