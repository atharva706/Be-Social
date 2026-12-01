import React from "react";

interface SkeletonProps {
  className?: string;
}

/**
 * Subtle animated skeleton placeholder block.
 */
export const Skeleton: React.FC<SkeletonProps> = ({ className = "" }) => {
  return (
    <div
      aria-hidden="true"
      className={[
        "animate-pulse rounded-lg bg-[var(--ds-bg-surface-muted)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    />
  );
};
