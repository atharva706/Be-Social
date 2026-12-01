import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRightIcon, MailIcon, User2Icon } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import AuthLayout from "../Components/AuthLayout";
import PasswordInput, { PasswordStrengthChecklist } from "../Components/PasswordInput";
import { Button } from "../Components/ui/Button";
import { Input } from "../Components/ui/Input";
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
      subtitle="Start scheduling smarter with Be Social"
      footer={
        <>
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-[var(--ds-primary-text)] hover:underline font-medium"
          >
            Sign In
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Full Name"
          type="text"
          required
          autoComplete="name"
          disabled={loading}
          placeholder="Jane Doe"
          icon={<User2Icon className="size-4" aria-hidden="true" />}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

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

        <Button
          type="submit"
          variant="primary"
          size="md"
          loading={loading}
          className="w-full"
        >
          {loading ? "Creating account..." : (
            <>
              Create Account
              <ArrowRightIcon className="size-4" aria-hidden="true" />
            </>
          )}
        </Button>
      </form>
    </AuthLayout>
  );
}
