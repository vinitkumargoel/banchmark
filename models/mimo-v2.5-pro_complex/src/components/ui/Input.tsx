import { type InputHTMLAttributes, forwardRef } from "react";
import clsx from "clsx";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, id, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label
            htmlFor={inputId}
            className="text-xs font-medium text-[var(--text-secondary)] uppercase tracking-[0.06em]"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={clsx(
            "h-8 px-3 text-sm rounded-[var(--radius-input)]",
            "bg-[var(--bg-surface)] text-[var(--text-primary)]",
            "border border-[var(--border)] placeholder:text-[var(--text-tertiary)]",
            "focus:outline-2 focus:outline-offset-0 focus:outline-[var(--focus-ring)]",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            error && "border-[var(--danger-fg)]",
            className
          )}
          {...props}
        />
        {error && (
          <p className="text-xs text-[var(--danger-fg)]">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
