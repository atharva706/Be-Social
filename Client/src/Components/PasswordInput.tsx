import { useState } from "react";
import { CheckCircle2Icon, CircleIcon, EyeIcon, EyeOffIcon, LockIcon } from "lucide-react";
import { checkPasswordStrength } from "../utils/authValidation";
import { Input } from "./ui/Input";

interface PasswordInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  autoComplete?: string;
  required?: boolean;
  disabled?: boolean;
}

export function PasswordStrengthChecklist({ password }: { password: string }) {
  if (!password) return null;

  const strength = checkPasswordStrength(password);
  const rules = [
    { label: "8+ characters", met: strength.minLength },
    { label: "Uppercase letter", met: strength.hasUpper },
    { label: "Lowercase letter", met: strength.hasLower },
    { label: "Number", met: strength.hasNumber },
    { label: "Special character", met: strength.hasSpecial },
  ];

  return (
    <div className="mt-2.5 grid grid-cols-2 gap-x-2 gap-y-1.5 px-0.5">
      {rules.map((rule) => (
        <div
          key={rule.label}
          className={`flex items-center gap-1.5 text-xs ${
            rule.met ? "text-[var(--ds-success)]" : "text-[var(--ds-text-muted)]"
          }`}
        >
          {rule.met ? (
            <CheckCircle2Icon className="size-3.5 shrink-0" aria-hidden="true" />
          ) : (
            <CircleIcon className="size-3.5 shrink-0" aria-hidden="true" />
          )}
          <span>{rule.label}</span>
        </div>
      ))}
    </div>
  );
}

export default function PasswordInput({
  label,
  value,
  onChange,
  placeholder = "••••••••",
  autoComplete = "current-password",
  required = true,
  disabled = false,
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <Input
      label={label}
      type={visible ? "text" : "password"}
      required={required}
      disabled={disabled}
      autoComplete={autoComplete}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      icon={<LockIcon className="size-4" aria-hidden="true" />}
      rightElement={
        <button
          type="button"
          aria-label={visible ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
          onClick={() => setVisible((prev) => !prev)}
          className="p-1 rounded-md text-[var(--ds-text-muted)] hover:text-[var(--ds-text-primary)] transition-colors cursor-pointer"
        >
          {visible ? (
            <EyeOffIcon className="size-4" aria-hidden="true" />
          ) : (
            <EyeIcon className="size-4" aria-hidden="true" />
          )}
        </button>
      }
    />
  );
}
