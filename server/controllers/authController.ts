import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import { User } from "../models/User.js";
import { AuthRequest } from "../middlewares/authMiddleware.js";
import {
    clearAuthCookie,
    generateOTP,
    generateResetToken,
    hashOTP,
    hashResetToken,
    isValidEmail,
    MAX_OTP_ATTEMPTS,
    normalizeEmail,
    OTP_EXPIRY_MS,
    OTP_RESEND_COOLDOWN_MS,
    RESET_TOKEN_EXPIRY_MS,
    sanitizeName,
    setAuthCookie,
    signAuthToken,
    validatePasswordStrength,
    verifyOTPHash,
} from "../utils/authUtils.js";
import {
    sendPasswordResetEmail,
    sendVerificationOTPEmail,
    sendWelcomeEmail,
} from "../services/emailService.js";

const BCRYPT_SALT_ROUNDS = 12;

const formatPublicUser = (user: any) => ({
    _id: user._id,
    name: user.name,
    email: user.email,
    isEmailVerified: Boolean(user.isEmailVerified),
    createdAt: user.createdAt,
});

// POST /api/auth/register
export const registerUser = async (req: Request, res: Response): Promise<void> => {
    try {
        const cleanName = sanitizeName(req.body?.name);
        const cleanEmail = normalizeEmail(req.body?.email);
        const password = req.body?.password;
        const confirmPassword = req.body?.confirmPassword;

        if (!cleanName || cleanName.length < 2 || cleanName.length > 80) {
            res.status(400).json({
                message: "Full name must be between 2 and 80 characters",
            });
            return;
        }

        if (!cleanEmail || !isValidEmail(cleanEmail)) {
            res.status(400).json({ message: "Please provide a valid email address" });
            return;
        }

        const strength = validatePasswordStrength(password);
        if (!strength.valid) {
            res.status(400).json({ message: strength.message });
            return;
        }

        if (password !== confirmPassword) {
            res.status(400).json({ message: "Passwords do not match" });
            return;
        }

        const existingUser = await User.findOne({ email: cleanEmail });
        if (existingUser) {
            if (existingUser.isEmailVerified) {
                res.status(409).json({
                    message: "An account with this email address is already registered",
                });
                return;
            }
            res.status(409).json({
                message:
                    "This email is already registered but not verified. Please verify your email or request a new OTP.",
                requiresVerification: true,
                email: cleanEmail,
            });
            return;
        }

        const salt = await bcrypt.genSalt(BCRYPT_SALT_ROUNDS);
        const hashedPassword = await bcrypt.hash(password, salt);

        const otp = generateOTP();
        const otpHash = hashOTP(otp);
        const now = new Date();

        const user = await User.create({
            name: cleanName,
            email: cleanEmail,
            password: hashedPassword,
            isEmailVerified: false,
            verificationOTPHash: otpHash,
            verificationOTPExpiry: new Date(now.getTime() + OTP_EXPIRY_MS),
            verificationOTPLastSentAt: now,
            verificationOTPAttempts: 0,
        });

        try {
            await sendVerificationOTPEmail(cleanEmail, cleanName, otp);
        } catch (emailError: any) {
            await User.findByIdAndDelete(user._id);
            console.error("Failed to send verification OTP email:", emailError);
            const message =
                emailError?.isEmailConfigError && process.env.NODE_ENV !== "production"
                    ? emailError.message
                    : "Failed to send verification email. Please verify your email configuration and try again.";
            res.status(500).json({ message });
            return;
        }

        res.status(201).json({
            success: true,
            message:
                "Registration successful. Please enter the 6-digit OTP sent to your email to verify your account.",
            user: formatPublicUser(user),
        });
    } catch (error: any) {
        if (error?.code === 11000) {
            res.status(409).json({
                message: "An account with this email address is already registered",
            });
            return;
        }
        res.status(500).json({ message: error?.message || "Server error" });
    }
};

// POST /api/auth/verify-email
export const verifyEmail = async (req: Request, res: Response): Promise<void> => {
    try {
        const cleanEmail = normalizeEmail(req.body?.email);
        const otp = typeof req.body?.otp === "string" ? req.body.otp.trim() : "";

        if (!cleanEmail || !isValidEmail(cleanEmail)) {
            res.status(400).json({ message: "Please provide a valid email address" });
            return;
        }

        if (!/^\d{6}$/.test(otp)) {
            res.status(400).json({ message: "Please provide a valid 6-digit OTP" });
            return;
        }

        const user = await User.findOne({ email: cleanEmail }).select(
            "+verificationOTPHash +verificationOTPExpiry +verificationOTPAttempts +tokenVersion"
        );

        if (!user) {
            res.status(400).json({ message: "Invalid verification code or email" });
            return;
        }

        if (user.isEmailVerified) {
            res.status(400).json({ message: "Email is already verified. Please sign in." });
            return;
        }

        if (!user.verificationOTPHash || !user.verificationOTPExpiry) {
            res.status(400).json({
                message: "No active verification code found. Please request a new OTP.",
            });
            return;
        }

        if (user.verificationOTPExpiry.getTime() < Date.now()) {
            user.verificationOTPHash = undefined;
            user.verificationOTPExpiry = undefined;
            user.verificationOTPAttempts = 0;
            await user.save();

            res.status(400).json({
                message: "Verification OTP has expired. Please request a new one.",
            });
            return;
        }

        if (user.verificationOTPAttempts >= MAX_OTP_ATTEMPTS) {
            user.verificationOTPHash = undefined;
            user.verificationOTPExpiry = undefined;
            user.verificationOTPAttempts = 0;
            await user.save();

            res.status(429).json({
                message:
                    "Too many incorrect OTP attempts. Please request a new verification code.",
            });
            return;
        }

        const isOtpValid = verifyOTPHash(otp, user.verificationOTPHash);
        if (!isOtpValid) {
            user.verificationOTPAttempts += 1;
            await user.save();
            res.status(400).json({ message: "Invalid verification OTP. Please try again." });
            return;
        }

        user.isEmailVerified = true;
        user.verificationOTPHash = undefined;
        user.verificationOTPExpiry = undefined;
        user.verificationOTPAttempts = 0;
        await user.save();

        sendWelcomeEmail(user.email, user.name).catch((err) => {
            console.error("Failed to send welcome email:", err?.message || err);
        });

        const token = signAuthToken(user._id.toString(), user.tokenVersion ?? 0);
        setAuthCookie(res, token);

        res.status(200).json({
            success: true,
            message: "Email verified successfully!",
            user: formatPublicUser(user),
        });
    } catch (error: any) {
        res.status(500).json({ message: error?.message || "Server error" });
    }
};

// POST /api/auth/resend-otp
export const resendOTP = async (req: Request, res: Response): Promise<void> => {
    try {
        const cleanEmail = normalizeEmail(req.body?.email);

        if (!cleanEmail || !isValidEmail(cleanEmail)) {
            res.status(400).json({ message: "Please provide a valid email address" });
            return;
        }

        const user = await User.findOne({ email: cleanEmail }).select(
            "+verificationOTPLastSentAt"
        );

        if (!user) {
            res.status(200).json({
                success: true,
                message:
                    "If an unverified account exists for this email, a new verification code has been sent.",
                cooldownSeconds: Math.ceil(OTP_RESEND_COOLDOWN_MS / 1000),
            });
            return;
        }

        if (user.isEmailVerified) {
            res.status(400).json({ message: "Email is already verified. Please sign in." });
            return;
        }

        if (user.verificationOTPLastSentAt) {
            const elapsed = Date.now() - user.verificationOTPLastSentAt.getTime();
            if (elapsed < OTP_RESEND_COOLDOWN_MS) {
                const retryAfter = Math.ceil((OTP_RESEND_COOLDOWN_MS - elapsed) / 1000);
                res.status(429).json({
                    message: `Please wait ${retryAfter} seconds before requesting another OTP.`,
                    retryAfter,
                });
                return;
            }
        }

        const otp = generateOTP();
        const now = new Date();

        user.verificationOTPHash = hashOTP(otp);
        user.verificationOTPExpiry = new Date(now.getTime() + OTP_EXPIRY_MS);
        user.verificationOTPLastSentAt = now;
        user.verificationOTPAttempts = 0;
        await user.save();

        await sendVerificationOTPEmail(user.email, user.name, otp);

        res.status(200).json({
            success: true,
            message: "A new 6-digit verification OTP has been sent to your email.",
            cooldownSeconds: Math.ceil(OTP_RESEND_COOLDOWN_MS / 1000),
        });
    } catch (error: any) {
        res.status(500).json({ message: error?.message || "Server error" });
    }
};

// POST /api/auth/login
export const loginUser = async (req: Request, res: Response): Promise<void> => {
    try {
        const cleanEmail = normalizeEmail(req.body?.email);
        const password = req.body?.password;

        if (!cleanEmail || !isValidEmail(cleanEmail) || typeof password !== "string" || !password) {
            res.status(400).json({ message: "Email and password are required" });
            return;
        }

        const user = await User.findOne({ email: cleanEmail }).select("+password +tokenVersion");

        if (!user || !(await bcrypt.compare(password, user.password))) {
            res.status(401).json({ message: "Invalid email or password" });
            return;
        }

        if (!user.isEmailVerified) {
            res.status(403).json({
                message: "Please verify your email address before signing in.",
                code: "EMAIL_NOT_VERIFIED",
                email: user.email,
            });
            return;
        }

        const token = signAuthToken(user._id.toString(), user.tokenVersion);
        setAuthCookie(res, token);

        res.status(200).json({
            success: true,
            message: "Signed in successfully",
            user: formatPublicUser(user),
        });
    } catch (error: any) {
        res.status(500).json({ message: error?.message || "Server error" });
    }
};

// POST /api/auth/logout
export const logoutUser = async (_req: Request, res: Response): Promise<void> => {
    clearAuthCookie(res);
    res.status(200).json({
        success: true,
        message: "Logged out successfully",
    });
};

// POST /api/auth/forgot-password
export const forgotPassword = async (req: Request, res: Response): Promise<void> => {
    try {
        const cleanEmail = normalizeEmail(req.body?.email);

        if (!cleanEmail || !isValidEmail(cleanEmail)) {
            res.status(400).json({ message: "Please provide a valid email address" });
            return;
        }

        const genericResponse = {
            success: true,
            message:
                "If an account with that email exists, a password reset link has been sent.",
        };

        const user = await User.findOne({ email: cleanEmail });
        if (!user) {
            res.status(200).json(genericResponse);
            return;
        }

        const { rawToken, hashedToken } = generateResetToken();
        user.resetPasswordTokenHash = hashedToken;
        user.resetPasswordExpiry = new Date(Date.now() + RESET_TOKEN_EXPIRY_MS);
        await user.save();

        const clientUrl = (process.env.CLIENT_URL || "http://localhost:5173").replace(/\/+$/, "");
        const resetUrl = `${clientUrl}/reset-password/${rawToken}`;

        try {
            await sendPasswordResetEmail(user.email, user.name, resetUrl);
        } catch (emailError: any) {
            user.resetPasswordTokenHash = undefined;
            user.resetPasswordExpiry = undefined;
            await user.save();
            console.error("Failed to send password reset email:", emailError);
            res.status(500).json({
                message: "Unable to send password reset email. Please try again later.",
            });
            return;
        }

        res.status(200).json(genericResponse);
    } catch (error: any) {
        res.status(500).json({ message: error?.message || "Server error" });
    }
};

// POST /api/auth/reset-password/:token
export const resetPassword = async (req: Request, res: Response): Promise<void> => {
    try {
        const rawToken = typeof req.params?.token === "string" ? req.params.token.trim() : "";
        const password = req.body?.password;
        const confirmPassword = req.body?.confirmPassword;

        if (!rawToken) {
            res.status(400).json({ message: "Invalid or missing password reset token" });
            return;
        }

        const strength = validatePasswordStrength(password);
        if (!strength.valid) {
            res.status(400).json({ message: strength.message });
            return;
        }

        if (password !== confirmPassword) {
            res.status(400).json({ message: "Passwords do not match" });
            return;
        }

        const hashedToken = hashResetToken(rawToken);
        const user = await User.findOne({ resetPasswordTokenHash: hashedToken }).select(
            "+resetPasswordExpiry +tokenVersion"
        );

        if (!user) {
            res.status(400).json({
                message: "Invalid or already used password reset link.",
            });
            return;
        }

        if (!user.resetPasswordExpiry || user.resetPasswordExpiry.getTime() < Date.now()) {
            user.resetPasswordTokenHash = undefined;
            user.resetPasswordExpiry = undefined;
            await user.save();

            res.status(400).json({
                message: "Password reset link has expired. Please request a new one.",
            });
            return;
        }

        const salt = await bcrypt.genSalt(BCRYPT_SALT_ROUNDS);
        user.password = await bcrypt.hash(password, salt);
        user.resetPasswordTokenHash = undefined;
        user.resetPasswordExpiry = undefined;
        user.tokenVersion = (user.tokenVersion || 0) + 1;
        await user.save();

        clearAuthCookie(res);

        res.status(200).json({
            success: true,
            message: "Password reset successful. Please sign in with your new password.",
        });
    } catch (error: any) {
        res.status(500).json({ message: error?.message || "Server error" });
    }
};

// GET /api/auth/me
export const getMe = async (req: AuthRequest, res: Response): Promise<void> => {
    res.status(200).json({
        success: true,
        user: formatPublicUser(req.user),
    });
};
