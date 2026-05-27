// file: src/components/ui/IconButton.tsx
import { forwardRef, type ButtonHTMLAttributes } from "react";
import clsx from "clsx";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  "aria-label": string;
  size?: "sm" | "md";
  variant?: "ghost" | "secondary";
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      "aria-label": ariaLabel,
      size = "md",
      variant = "ghost",
      className,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type="button"
        aria-label={ariaLabel}
        className={clsx(
          "inline-flex items-center justify-center rounded-[var(--radius-input)] transition-colors",
          variant === "ghost" && "text-text-tertiary hover:text-text-secondary hover:bg-bg-surface-2",
          variant === "secondary" && "text-text-secondary hover:text-text-primary bg-bg-surface border border-border hover:bg-bg-surface-2",
          size === "sm" && "h-7 w-7",
          size === "md" && "h-8 w-8",
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

IconButton.displayName = "IconButton";
