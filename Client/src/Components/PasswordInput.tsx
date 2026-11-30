import { useState } from "react";
import { CheckCircle2Icon, CircleIcon, EyeIcon, EyeOffIcon, LockIcon } from "lucide-react";
import { checkPasswordStrength } from "../utils/authValidation";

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
        <div className="mt-2.5 grid grid-cols-2 gap-x-2 gap-y-1 px-1">
            {rules.map((rule) => (
                <div
                    key={rule.label}
                    className={`flex items-center gap-1.5 text-xs ${
                        rule.met ? "text-emerald-600" : "text-slate-400"
                    }`}
                >
                    {rule.met ? (
                        <CheckCircle2Icon className="size-3.5 shrink-0" />
                    ) : (
                        <CircleIcon className="size-3.5 shrink-0" />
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
        <div>
            <label className="block mb-1.5 font-medium text-slate-700">{label}</label>
            <div className="relative">
                <LockIcon className="size-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                <input
                    type={visible ? "text" : "password"}
                    required={required}
                    disabled={disabled}
                    autoComplete={autoComplete}
                    placeholder={placeholder}
                    className="w-full pl-10 pr-11 py-2.5 bg-slate-50 outline-indigo-300 border border-slate-200 rounded-full text-slate-900 placeholder:text-slate-400 disabled:opacity-60"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                />
                <button
                    type="button"
                    tabIndex={-1}
                    aria-label={visible ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
                    onClick={() => setVisible((prev) => !prev)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                    {visible ? <EyeOffIcon className="size-4" /> : <EyeIcon className="size-4" />}
                </button>
            </div>
        </div>
    );
}
