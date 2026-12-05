import React from "react";

export type BadgeVariant = "primary" | "accent" | "neutral" | "success" | "error";

const BADGE_CLASSES: Record<BadgeVariant, string> = {
  primary:
    "bg-[var(--ds-primary-soft)] text-[var(--ds-primary-text)] border-[var(--ds-primary-border)]",
  accent:
    "bg-[var(--ds-accent-soft)] text-[var(--ds-accent)] border-transparent",
  neutral:
    "bg-[var(--ds-bg-surface-muted)] text-[var(--ds-text-secondary)] border-[var(--ds-border-subtle)]",
  success:
    "bg-[var(--ds-success-soft)] text-[var(--ds-success)] border-transparent",
  error:
    "bg-[var(--ds-error-soft)] text-[var(--ds-error)] border-transparent",
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

/**
 * Compact status or category pill aligned with semantic design tokens.
 */
export const Badge: React.FC<BadgeProps> = ({
  variant = "primary",
  className = "",
  children,
  ...props
}) => {
  return (
    <span
      className={[
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-tight",
        BADGE_CLASSES[variant],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </span>
  );
};
