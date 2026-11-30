import { Router } from "express";
import {
    forgotPassword,
    getMe,
    loginUser,
    logoutUser,
    registerUser,
    resendOTP,
    resetPassword,
    verifyEmail,
} from "../controllers/authController.js";
import { protect } from "../middlewares/authMiddleware.js";
import {
    forgotPasswordLimiter,
    loginLimiter,
    registerLimiter,
    resendOtpLimiter,
    resetPasswordLimiter,
    verifyOtpLimiter,
} from "../middlewares/rateLimitMiddleware.js";

const authRouter = Router();

authRouter.post("/register", registerLimiter, registerUser);
authRouter.post("/verify-email", verifyOtpLimiter, verifyEmail);
authRouter.post("/resend-otp", resendOtpLimiter, resendOTP);
authRouter.post("/login", loginLimiter, loginUser);
authRouter.post("/logout", logoutUser);
authRouter.post("/forgot-password", forgotPasswordLimiter, forgotPassword);
authRouter.post("/reset-password/:token", resetPasswordLimiter, resetPassword);
authRouter.get("/me", protect, getMe);

export default authRouter;
