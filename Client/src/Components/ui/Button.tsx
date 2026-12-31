import React from "react";
import { Loader2Icon } from "lucide-react";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--ds-primary)] text-white hover:bg-[var(--ds-primary-hover)] shadow-[0_2px_8px_rgba(37,117,252,0.22)] hover:shadow-[0_6px_20px_rgba(37,117,252,0.3)] border border-transparent",
  secondary:
    "bg-[var(--ds-bg-surface)] text-[var(--ds-text-primary)] border border-[var(--ds-border-subtle)] hover:bg-[var(--ds-bg-surface-muted)] shadow-[var(--ds-shadow-sm)]",
  ghost:
    "bg-transparent text-[var(--ds-text-secondary)] hover:text-[var(--ds-text-primary)] hover:bg-[var(--ds-bg-surface-muted)] border border-transparent",
  danger:
    "bg-[var(--ds-error)] text-white hover:opacity-90 shadow-[var(--ds-shadow-sm)] border border-transparent",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-[13px] gap-1.5 rounded-[8px]",
  md: "h-10 px-5 text-[13.5px] gap-2 rounded-[8px]",
  lg: "h-11 px-6 text-sm gap-2 rounded-[8px]",
};

/**
 * Builds consistent Tailwind class names for buttons, links, and anchors.
 */
// eslint-disable-next-line react-refresh/only-export-components
export function buttonClasses({
  variant = "primary",
  size = "md",
  className = "",
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}): string {
  return [
    "inline-flex items-center justify-center font-medium select-none cursor-pointer",
    "transition-all duration-200 ease-out",
    "active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-primary)]",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
}

/**
 * Reusable button component with variant, size, and async loading states.
 */
export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  type = "button",
  ...props
}) => {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={buttonClasses({ variant, size, className })}
      {...props}
    >
      {loading && <Loader2Icon className="size-4 animate-spin shrink-0" aria-hidden="true" />}
      {children}
    </button>
  );
};
