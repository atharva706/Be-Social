import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRightIcon, MailIcon } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import AuthLayout from "../Components/AuthLayout";
import PasswordInput from "../Components/PasswordInput";
import { getApiErrorMessage, validateEmailFormat } from "../utils/authValidation";

export default function Login() {
    const location = useLocation();
    const navigate = useNavigate();
    const { login } = useAuth();

    const prefilledEmail =
        (location.state as { email?: string } | null)?.email || "";

    const [email, setEmail] = useState(prefilledEmail);
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const trimmedEmail = email.trim();
        if (!validateEmailFormat(trimmedEmail)) {
            toast.error("Please enter a valid email address");
            return;
        }
        if (!password) {
            toast.error("Please enter your password");
            return;
        }

        setLoading(true);
        try {
            await login(trimmedEmail, password);
            toast.success("Signed in successfully");
            const destination =
                (location.state as { from?: { pathname?: string } } | null)?.from
                    ?.pathname || "/dashboard";
            navigate(destination, { replace: true });
        } catch (error: unknown) {
            if (
                axios.isAxiosError(error) &&
                error.response?.status === 403 &&
                error.response?.data?.code === "EMAIL_NOT_VERIFIED"
            ) {
                toast.error("Please verify your email before signing in");
                navigate("/verify-email", {
                    state: { email: error.response.data.email || trimmedEmail },
                });
                return;
            }
            toast.error(getApiErrorMessage(error, "Unable to sign in"));
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout
            title="Welcome back"
            subtitle="Sign in to your Scheduler dashboard"
            footer={
                <>
                    Don't have an account?{" "}
                    <Link
                        to="/signup"
                        className="text-indigo-600 hover:text-indigo-700 font-medium"
                    >
                        Create one free
                    </Link>
                </>
            }
        >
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

                <PasswordInput
                    label="Password"
                    value={password}
                    onChange={setPassword}
                    autoComplete="current-password"
                    disabled={loading}
                />

                <div className="flex items-center justify-end">
                    <Link
                        to="/forgot-password"
                        className="text-xs font-medium text-indigo-600 hover:text-indigo-700"
                    >
                        Forgot password?
                    </Link>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-2.5 px-4 bg-linear-to-r from-indigo-600 to-indigo-500 hover:from-indigo-700 hover:to-indigo-600 text-white rounded-full text-sm font-medium transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
                >
                    {loading ? (
                        "Signing in..."
                    ) : (
                        <>
                            Sign In <ArrowRightIcon className="size-4" />
                        </>
                    )}
                </button>
            </form>
        </AuthLayout>
    );
}
