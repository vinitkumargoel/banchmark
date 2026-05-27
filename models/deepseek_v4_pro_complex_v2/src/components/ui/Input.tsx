// file: src/components/ui/Input.tsx
import { forwardRef, type InputHTMLAttributes } from "react";
import clsx from "clsx";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ error, className, ...props }, ref) => {
    return (
      <div className="w-full">
        <input
          ref={ref}
          className={clsx(
            "h-8 w-full rounded-[var(--radius-input)] border bg-bg-surface px-2.5 text-[13px] text-text-primary",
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

Input.displayName = "Input";