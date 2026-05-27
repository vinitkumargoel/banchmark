import type { InputHTMLAttributes, ReactNode } from "react";
import { clsx } from "clsx";

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "prefix"> {
  label?: string;
  error?: string | undefined;
  hint?: string | undefined;
  prefix?: ReactNode;
  suffix?: ReactNode;
  fullWidth?: boolean;
}

export function Input({
  label,
  error,
  hint,
  prefix,
  suffix,
  fullWidth = false,
  className,
  id,
  ...props
}: InputProps) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className={clsx("flex flex-col gap-1.5", fullWidth && "w-full")}>
      {label && (
        <label
          htmlFor={inputId}
          className="text-xs font-medium text-[var(--text-secondary)]"
        >
          {label}
          {props.required && <span className="text-[var(--danger-fg)] ml-0.5">*</span>}
        </label>
      )}
      <div className={clsx("relative flex items-center", fullWidth && "w-full")}>
        {prefix && (
          <span className="absolute left-3 text-[var(--text-tertiary)] pointer-events-none flex items-center">
            {prefix}
          </span>
        )}
        <input
          id={inputId}
          className={clsx(
            "h-8 w-full bg-[var(--bg-surface)] border rounded-[6px]",
            "text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]",
            "transition-colors duration-100",
            "focus:outline-2 focus:outline-[var(--focus-ring)] focus:outline-offset-0 focus:border-transparent",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            error
              ? "border-[var(--danger-fg)]"
              : "border-[var(--border)] hover:border-[var(--border-strong)]",
            prefix ? "pl-9" : "pl-3",
            suffix ? "pr-9" : "pr-3",
            className
          )}
          {...props}
        />
        {suffix && (
          <span className="absolute right-3 text-[var(--text-tertiary)] pointer-events-none flex items-center">
            {suffix}
          </span>
        )}
      </div>
      {error && <p className="text-xs text-[var(--danger-fg)]">{error}</p>}
      {hint && !error && <p className="text-xs text-[var(--text-tertiary)]">{hint}</p>}
    </div>
  );
}
