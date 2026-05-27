import { type TextareaHTMLAttributes, forwardRef } from "react";
import clsx from "clsx";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className, id, ...props }, ref) => {
    const textareaId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label
            htmlFor={textareaId}
            className="text-xs font-medium text-[var(--text-secondary)] uppercase tracking-[0.06em]"
          >
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          className={clsx(
            "min-h-[80px] px-3 py-2 text-sm rounded-[var(--radius-input)]",
            "bg-[var(--bg-surface)] text-[var(--text-primary)]",
            "border border-[var(--border)] placeholder:text-[var(--text-tertiary)]",
            "focus:outline-2 focus:outline-offset-0 focus:outline-[var(--focus-ring)]",
            "disabled:opacity-50 disabled:cursor-not-allowed resize-y",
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

Textarea.displayName = "Textarea";
