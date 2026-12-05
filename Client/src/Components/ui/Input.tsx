import React from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: React.ReactNode;
  rightElement?: React.ReactNode;
  error?: string;
}

/**
 * Accessible form input styled with design-system tokens, focus ring, and optional leading icon.
 */
export const Input: React.FC<InputProps> = ({
  label,
  icon,
  rightElement,
  error,
  id,
  className = "",
  ...props
}) => {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="block mb-1.5 text-sm font-medium text-[var(--ds-text-primary)]"
        >
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--ds-text-muted)] pointer-events-none flex items-center">
            {icon}
          </span>
        )}
        <input
          id={inputId}
          className={[
            "w-full h-11 rounded-[10px] bg-[var(--ds-bg-stone-soft)] border text-sm text-[var(--ds-text-primary)] placeholder:text-[var(--ds-text-muted)]",
            "transition-colors duration-150",
            "focus:outline-none focus:bg-[var(--ds-bg-surface)] focus:border-[var(--ds-primary)] focus:ring-2 focus:ring-[var(--ds-primary-soft)]",
            "disabled:opacity-60 disabled:cursor-not-allowed",
            error ? "border-[var(--ds-error)]" : "border-[var(--ds-border-subtle)]",
            icon ? "pl-10" : "px-3.5",
            rightElement ? "pr-11" : "pr-3.5",
            className,
          ]
            .filter(Boolean)
            .join(" ")}
          {...props}
        />
        {rightElement && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center">
            {rightElement}
          </div>
        )}
      </div>
      {error && (
        <p className="mt-1.5 text-xs text-[var(--ds-error)]" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};
