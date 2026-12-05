import React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
}

const PADDING_MAP = {
  none: "",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

/**
 * Surface container card using design-system border, radius, and layered shadow tokens.
 */
export const Card: React.FC<CardProps> = ({
  interactive = false,
  padding = "md",
  className = "",
  children,
  ...props
}) => {
  return (
    <div
      className={[
        "rounded-2xl bg-[var(--ds-bg-surface)] border border-[var(--ds-border-subtle)] shadow-[var(--ds-shadow-sm)]",
        interactive
          ? "transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[var(--ds-shadow-md)] hover:border-[var(--ds-border-strong)]"
          : "",
        PADDING_MAP[padding],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </div>
  );
};
