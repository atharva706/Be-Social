import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowRightIcon, KeyRoundIcon, MailIcon, RefreshCwIcon } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";
import api from "../api/axios";
import AuthLayout from "../Components/AuthLayout";
import { Button } from "../Components/ui/Button";
import { Input } from "../Components/ui/Input";
import { getApiErrorMessage, validateEmailFormat } from "../utils/authValidation";

export default function VerifyEmail() {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const initialEmail =
    (location.state as { email?: string } | null)?.email ||
    searchParams.get("email") ||
    "";

  const [email, setEmail] = useState(initialEmail);
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [cooldown, setCooldown] = useState(initialEmail ? 60 : 0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setInterval(() => {
      setCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldown]);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedEmail = email.trim();
    const trimmedOtp = otp.trim();

    if (!validateEmailFormat(trimmedEmail)) {
      toast.error("Please enter a valid email address");
      return;
    }
    if (!/^\d{6}$/.test(trimmedOtp)) {
      toast.error("Please enter the 6-digit numeric OTP");
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.post("/api/auth/verify-email", {
        email: trimmedEmail,
        otp: trimmedOtp,
      });
      toast.success(data.message || "Email verified successfully!");
      navigate("/login", { state: { email: trimmedEmail }, replace: true });
    } catch (error: unknown) {
      toast.error(getApiErrorMessage(error, "Verification failed"));
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    const trimmedEmail = email.trim();
    if (!validateEmailFormat(trimmedEmail)) {
      toast.error("Please enter your registered email address first");
      return;
    }
    if (cooldown > 0 || resending) return;

    setResending(true);
    try {
      const { data } = await api.post("/api/auth/resend-otp", {
        email: trimmedEmail,
      });
      toast.success(data.message || "A new verification code has been sent");
      setCooldown(data.cooldownSeconds || 60);
    } catch (error: unknown) {
      if (axios.isAxiosError(error) && error.response?.status === 429) {
        const retryAfter = error.response.data?.retryAfter;
        if (typeof retryAfter === "number" && retryAfter > 0) {
          setCooldown(retryAfter);
        }
      }
      toast.error(getApiErrorMessage(error, "Could not resend OTP"));
    } finally {
      setResending(false);
    }
  };

  return (
    <AuthLayout
      title="Verify your email"
      subtitle="Enter the 6-digit code sent to your inbox (expires in 5 minutes)"
      footer={
        <>
          Back to{" "}
          <Link
            to="/login"
            className="text-[var(--ds-primary-text)] hover:underline font-medium"
          >
            Sign In
          </Link>
        </>
      }
    >
      <form onSubmit={handleVerify} className="space-y-4">
        <Input
          label="Email Address"
          type="email"
          required
          disabled={loading}
          placeholder="you@company.com"
          icon={<MailIcon className="size-4" aria-hidden="true" />}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Input
          label="6-Digit Verification Code"
          type="text"
          inputMode="numeric"
          maxLength={6}
          required
          disabled={loading}
          placeholder="123456"
          icon={<KeyRoundIcon className="size-4" aria-hidden="true" />}
          className="tracking-[0.35em] font-mono placeholder:tracking-normal placeholder:font-sans"
          value={otp}
          onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
        />

        <Button
          type="submit"
          variant="primary"
          size="md"
          loading={loading}
          className="w-full"
        >
          {loading ? "Verifying..." : (
            <>
              Verify Email
              <ArrowRightIcon className="size-4" aria-hidden="true" />
            </>
          )}
        </Button>
      </form>

      <div className="mt-5 pt-4 border-t border-[var(--ds-border-subtle)] flex items-center justify-between text-xs text-[var(--ds-text-muted)]">
        <span>Didn&apos;t receive the code?</span>
        <button
          type="button"
          onClick={handleResendOTP}
          disabled={cooldown > 0 || resending}
          className="inline-flex items-center gap-1.5 font-medium text-[var(--ds-primary-text)] hover:underline disabled:text-[var(--ds-text-muted)] disabled:no-underline disabled:cursor-not-allowed cursor-pointer"
        >
          <RefreshCwIcon className={`size-3.5 ${resending ? "animate-spin" : ""}`} aria-hidden="true" />
          {resending
            ? "Sending..."
            : cooldown > 0
            ? `Resend in ${cooldown}s`
            : "Resend OTP"}
        </button>
      </div>
    </AuthLayout>
  );
}
