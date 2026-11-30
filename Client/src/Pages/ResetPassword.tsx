import React, { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowRightIcon } from "lucide-react";
import toast from "react-hot-toast";
import api from "../api/axios";
import AuthLayout from "../Components/AuthLayout";
import PasswordInput, { PasswordStrengthChecklist } from "../Components/PasswordInput";
import { checkPasswordStrength, getApiErrorMessage } from "../utils/authValidation";

export default function ResetPassword() {
    const { token } = useParams<{ token: string }>();
    const navigate = useNavigate();

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const strength = checkPasswordStrength(password);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!token) {
            toast.error("Invalid password reset link");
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
            const { data } = await api.post(`/api/auth/reset-password/${token}`, {
                password,
                confirmPassword,
            });
            toast.success(data.message || "Password reset successful");
            navigate("/login", { replace: true });
        } catch (error: unknown) {
            toast.error(getApiErrorMessage(error, "Unable to reset password"));
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout
            title="Set a new password"
            subtitle="Choose a strong password for your Scheduler account"
            footer={
                <>
                    Need a new link?{" "}
                    <Link
                        to="/forgot-password"
                        className="text-indigo-600 hover:text-indigo-700 font-medium"
                    >
                        Request reset
                    </Link>
                </>
            }
        >
            <form onSubmit={handleSubmit} className="space-y-4 text-sm">
                <div>
                    <PasswordInput
                        label="New Password"
                        value={password}
                        onChange={setPassword}
                        autoComplete="new-password"
                        disabled={loading}
                    />
                    <PasswordStrengthChecklist password={password} />
                </div>

                <PasswordInput
                    label="Confirm New Password"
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
                        "Updating password..."
                    ) : (
                        <>
                            Reset Password <ArrowRightIcon className="size-4" />
                        </>
                    )}
                </button>
            </form>
        </AuthLayout>
    );
}
