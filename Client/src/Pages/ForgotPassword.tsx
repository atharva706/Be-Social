import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRightIcon, CheckCircle2Icon, MailIcon } from "lucide-react";
import toast from "react-hot-toast";
import api from "../api/axios";
import AuthLayout from "../Components/AuthLayout";
import { getApiErrorMessage, validateEmailFormat } from "../utils/authValidation";

export default function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const trimmedEmail = email.trim();
        if (!validateEmailFormat(trimmedEmail)) {
            toast.error("Please enter a valid email address");
            return;
        }

        setLoading(true);
        try {
            const { data } = await api.post("/api/auth/forgot-password", {
                email: trimmedEmail,
            });
            toast.success(data.message || "Reset instructions sent if account exists");
            setSubmitted(true);
        } catch (error: unknown) {
            toast.error(getApiErrorMessage(error, "Unable to process request"));
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout
            title="Forgot your password?"
            subtitle="Enter your email and we'll send you a reset link"
            footer={
                <>
                    Remember your password?{" "}
                    <Link
                        to="/login"
                        className="text-indigo-600 hover:text-indigo-700 font-medium"
                    >
                        Back to Sign In
                    </Link>
                </>
            }
        >
            {submitted ? (
                <div className="rounded-xl bg-indigo-50 border border-indigo-100 p-4 text-sm text-slate-700 space-y-2 text-center">
                    <CheckCircle2Icon className="size-8 text-indigo-600 mx-auto" />
                    <p className="font-medium text-slate-900">Check your email</p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                        If an account is registered for{" "}
                        <span className="font-medium text-slate-800">{email.trim()}</span>,
                        a password reset link has been sent. The link expires in 15 minutes.
                    </p>
                    <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="mt-2 text-xs font-medium text-indigo-600 hover:text-indigo-700 cursor-pointer"
                    >
                        Try another email
                    </button>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-sm">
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

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-2.5 px-4 bg-linear-to-r from-indigo-600 to-indigo-500 hover:from-indigo-700 hover:to-indigo-600 text-white rounded-full text-sm font-medium transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
                    >
                        {loading ? (
                            "Sending reset link..."
                        ) : (
                            <>
                                Send Reset Link <ArrowRightIcon className="size-4" />
                            </>
                        )}
                    </button>
                </form>
            )}
        </AuthLayout>
    );
}
