import type { TextareaHTMLAttributes } from "react";
import { clsx } from "clsx";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string | undefined;
  hint?: string | undefined;
  fullWidth?: boolean;
}

export function Textarea({
  label,
  error,
  hint,
  fullWidth = false,
  className,
  id,
  ...props
}: TextareaProps) {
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
      <textarea
        id={inputId}
        className={clsx(
          "w-full min-h-[80px] bg-[var(--bg-surface)] border rounded-[6px]",
          "px-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]",
          "transition-colors duration-100 resize-y",
          "focus:outline-2 focus:outline-[var(--focus-ring)] focus:outline-offset-0 focus:border-transparent",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          error
            ? "border-[var(--danger-fg)]"
            : "border-[var(--border)] hover:border-[var(--border-strong)]",
          className
        )}
        {...props}
      />
      {error && <p className="text-xs text-[var(--danger-fg)]">{error}</p>}
      {hint && !error && <p className="text-xs text-[var(--text-tertiary)]">{hint}</p>}
    </div>
  );
}
