import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRightIcon, MailIcon, User2Icon } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import AuthLayout from "../Components/AuthLayout";
import PasswordInput, { PasswordStrengthChecklist } from "../Components/PasswordInput";
import {
    checkPasswordStrength,
    getApiErrorMessage,
    validateEmailFormat,
} from "../utils/authValidation";

export default function Signup() {
    const navigate = useNavigate();
    const { register } = useAuth();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const strength = checkPasswordStrength(password);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const trimmedName = name.trim();
        const trimmedEmail = email.trim();

        if (trimmedName.length < 2 || trimmedName.length > 80) {
            toast.error("Full name must be between 2 and 80 characters");
            return;
        }
        if (!validateEmailFormat(trimmedEmail)) {
            toast.error("Please enter a valid email address");
            return;
        }
        if (!strength.isValid) {
            toast.error(strength.firstError || "Please choose a stronger password");
            return;
        }
        if (password !== confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        setLoading(true);
        try {
            const response = await register(trimmedName, trimmedEmail, password, confirmPassword);
            toast.success(response.message || "Verification OTP sent to your email");
            navigate("/verify-email", { state: { email: trimmedEmail } });
        } catch (error: unknown) {
            if (
                axios.isAxiosError(error) &&
                error.response?.status === 409 &&
                error.response?.data?.requiresVerification
            ) {
                toast.error(error.response.data.message);
                navigate("/verify-email", {
                    state: { email: error.response.data.email || trimmedEmail },
                });
                return;
            }
            toast.error(getApiErrorMessage(error, "Unable to create account"));
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout
            title="Create your account"
            subtitle="Start scheduling smarter in seconds"
            footer={
                <>
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="text-indigo-600 hover:text-indigo-700 font-medium"
                    >
                        Sign In
                    </Link>
                </>
            }
        >
            <form onSubmit={handleSubmit} className="space-y-4 text-sm">
                <div>
                    <label className="block mb-1.5 font-medium text-slate-700">
                        Full Name
                    </label>
                    <div className="relative">
                        <User2Icon className="size-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                        <input
                            type="text"
                            required
                            autoComplete="name"
                            disabled={loading}
                            placeholder="Jane Doe"
                            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 outline-indigo-300 border border-slate-200 rounded-full text-slate-900 placeholder:text-slate-400 disabled:opacity-60"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>
                </div>

                <div>
                    <label className="block mb-1.5 font-medium text-slate-700">
                        Email Address
                    </label>
                    <div className="relative">
                        <MailIcon className="size-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                        <input
                            type="email"
                            required
                            autoComplete="email"
                            disabled={loading}
                            placeholder="you@company.com"
                            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 outline-indigo-300 border border-slate-200 rounded-full text-slate-900 placeholder:text-slate-400 disabled:opacity-60"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                </div>

                <div>
                    <PasswordInput
                        label="Password"
                        value={password}
                        onChange={setPassword}
                        autoComplete="new-password"
                        disabled={loading}
                    />
                    <PasswordStrengthChecklist password={password} />
                </div>

                <PasswordInput
                    label="Confirm Password"
                    value={confirmPassword}
                    onChange={setConfirmPassword}
                    autoComplete="new-password"
                    disabled={loading}
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-2.5 px-4 bg-linear-to-r from-indigo-600 to-indigo-500 hover:from-indigo-700 hover:to-indigo-600 text-white rounded-full text-sm font-medium transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
                >
                    {loading ? (
                        "Creating account..."
                    ) : (
                        <>
                            Create Account <ArrowRightIcon className="size-4" />
                        </>
                    )}
                </button>
            </form>
        </AuthLayout>
    );
}
