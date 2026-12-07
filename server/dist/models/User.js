import mongoose, { Schema } from "mongoose";
const userSchema = new Schema({
    name: {
        type: String,
        required: [true, "Full name is required"],
        trim: true,
        minlength: [2, "Name must be at least 2 characters"],
        maxlength: [80, "Name cannot exceed 80 characters"],
    },
    email: {
        type: String,
        required: [true, "Email address is required"],
        unique: true,
        lowercase: true,
        trim: true,
        index: true,
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        select: false,
    },
    zernioProfileId: {
        type: String,
        index: true,
    },
    isEmailVerified: {
        type: Boolean,
        default: false,
    },
    verificationOTPHash: {
        type: String,
        select: false,
    },
    verificationOTPExpiry: {
        type: Date,
        select: false,
    },
    verificationOTPLastSentAt: {
        type: Date,
        select: false,
    },
    verificationOTPAttempts: {
        type: Number,
        default: 0,
        select: false,
    },
    resetPasswordTokenHash: {
        type: String,
        select: false,
        index: true,
    },
    resetPasswordExpiry: {
        type: Date,
        select: false,
    },
    tokenVersion: {
        type: Number,
        default: 0,
        select: false,
    },
}, { timestamps: true });
export const User = mongoose.model("User", userSchema);
