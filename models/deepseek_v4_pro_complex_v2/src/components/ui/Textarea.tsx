// file: src/components/ui/Textarea.tsx
import { forwardRef, type TextareaHTMLAttributes } from "react";
import clsx from "clsx";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ error, className, ...props }, ref) => {
    return (
      <div className="w-full">
        <textarea
          ref={ref}
          className={clsx(
            "w-full rounded-[var(--radius-input)] border bg-bg-surface px-2.5 py-1.5 text-[13px] text-text-primary resize-y min-h-[80px]",
            "placeholder:text-text-tertiary",
            "focus:outline-none focus:border-[var(--focus-ring)]",
            error
              ? "border-[var(--danger-fg)]"
              : "border-border hover:border-border-strong",
            className
          )}
          {...props}
        />
        {error && (
          <p className="mt-1 text-[11px] text-[var(--danger-fg)]">{error}</p>
        )}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";