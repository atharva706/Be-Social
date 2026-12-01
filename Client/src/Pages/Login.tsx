import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRightIcon, MailIcon } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import AuthLayout from "../Components/AuthLayout";
import PasswordInput from "../Components/PasswordInput";
import { Button } from "../Components/ui/Button";
import { Input } from "../Components/ui/Input";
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
      subtitle="Sign in to your Be Social workspace"
      footer={
        <>
          Don&apos;t have an account?{" "}
          <Link
            to="/signup"
            className="text-[var(--ds-primary-text)] hover:underline font-medium"
          >
            Create one free
          </Link>
        </>
      }
    >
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
            className="text-xs font-medium text-[var(--ds-primary-text)] hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="md"
          loading={loading}
          className="w-full"
        >
          {loading ? "Signing in..." : (
            <>
              Sign In
              <ArrowRightIcon className="size-4" aria-hidden="true" />
            </>
          )}
        </Button>
      </form>
    </AuthLayout>
  );
}
