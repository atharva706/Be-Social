import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRightIcon, CheckCircle2Icon, MailIcon } from "lucide-react";
import toast from "react-hot-toast";
import api from "../api/axios";
import AuthLayout from "../Components/AuthLayout";
import { Button } from "../Components/ui/Button";
import { Input } from "../Components/ui/Input";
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
            className="text-[var(--ds-primary-text)] hover:underline font-medium"
          >
            Back to Sign In
          </Link>
        </>
      }
    >
      {submitted ? (
        <div className="rounded-xl bg-[var(--ds-primary-soft)] border border-[var(--ds-primary-border)] p-5 text-sm space-y-2.5 text-center">
          <CheckCircle2Icon
            className="size-8 text-[var(--ds-primary-text)] mx-auto"
            aria-hidden="true"
          />
          <p className="font-semibold text-[var(--ds-text-primary)]">Check your email</p>
          <p className="text-xs text-[var(--ds-text-secondary)] leading-relaxed">
            If an account is registered for{" "}
            <span className="font-semibold text-[var(--ds-text-primary)]">{email.trim()}</span>,
            a password reset link has been sent. The link expires in 15 minutes.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-2 inline-block text-xs font-medium text-[var(--ds-primary-text)] hover:underline cursor-pointer"
          >
            Try another email
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Email Address"
            type="email"
            required
            autoComplete="email"
            disabled={loading}
            placeholder="you@company.com"
            icon={<MailIcon className="size-4" aria-hidden="true" />}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <Button
            type="submit"
            variant="primary"
            size="md"
            loading={loading}
            className="w-full"
          >
            {loading ? "Sending reset link..." : (
              <>
                Send Reset Link
                <ArrowRightIcon className="size-4" aria-hidden="true" />
              </>
            )}
          </Button>
        </form>
      )}
    </AuthLayout>
  );
}
