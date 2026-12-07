import mongoose, { Document, Schema } from "mongoose";

export interface IUser extends Document {
    name: string;
    email: string;
    password: string;
    zernioProfileId?: string;
    isEmailVerified: boolean;
    verificationOTPHash?: string;
    verificationOTPExpiry?: Date;
    verificationOTPLastSentAt?: Date;
    verificationOTPAttempts: number;
    resetPasswordTokenHash?: string;
    resetPasswordExpiry?: Date;
    tokenVersion: number;
    createdAt: Date;
    updatedAt: Date;
}

const userSchema = new Schema<IUser>(
    {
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
    },
    { timestamps: true }
);

export const User = mongoose.model<IUser>("User", userSchema);
