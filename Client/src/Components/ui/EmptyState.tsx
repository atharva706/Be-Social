import React from "react";

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}

/**
 * Consistent empty-state block for lists, feeds, and queues.
 */
export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  action,
  className = "",
}) => {
  return (
    <div
      className={[
        "flex flex-col items-center justify-center text-center py-12 px-6",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="size-12 rounded-[12px] bg-[var(--ds-bg-surface-muted)] text-[var(--ds-primary-text)] flex items-center justify-center mb-3.5">
        {icon}
      </div>
      <h3 className="font-display text-sm font-semibold text-[var(--ds-text-primary)]">{title}</h3>
      <p className="mt-1 text-xs sm:text-sm text-[var(--ds-text-muted)] max-w-xs leading-relaxed">
        {description}
      </p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
};
