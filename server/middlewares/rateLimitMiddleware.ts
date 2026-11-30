import rateLimit from "express-rate-limit";

const createLimiter = (windowMs: number, max: number, message: string) =>
    rateLimit({
        windowMs,
        max,
        standardHeaders: "draft-7",
        legacyHeaders: false,
        message: { message },
    });

export const registerLimiter = createLimiter(
    15 * 60 * 1000,
    10,
    "Too many registration attempts. Please try again after 15 minutes."
);

export const loginLimiter = createLimiter(
    15 * 60 * 1000,
    10,
    "Too many login attempts. Please try again after 15 minutes."
);

export const verifyOtpLimiter = createLimiter(
    15 * 60 * 1000,
    15,
    "Too many OTP verification attempts. Please try again after 15 minutes."
);

export const resendOtpLimiter = createLimiter(
    15 * 60 * 1000,
    6,
    "Too many OTP resend requests. Please try again later."
);

export const forgotPasswordLimiter = createLimiter(
    15 * 60 * 1000,
    6,
    "Too many password reset requests. Please try again after 15 minutes."
);

export const resetPasswordLimiter = createLimiter(
    15 * 60 * 1000,
    10,
    "Too many password reset attempts. Please try again after 15 minutes."
);
