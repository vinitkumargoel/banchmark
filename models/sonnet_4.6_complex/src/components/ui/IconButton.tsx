import type { ButtonHTMLAttributes, ReactNode } from "react";
import { clsx } from "clsx";
import type { ButtonVariant, ButtonSize } from "./Button";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  "aria-label": string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  active?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  default: "bg-[var(--accent)] text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] border-transparent",
  secondary: "bg-[var(--bg-surface-2)] text-[var(--text-secondary)] hover:bg-[var(--border-subtle)] border-[var(--border)]",
  ghost: "bg-transparent text-[var(--text-tertiary)] hover:bg-[var(--bg-surface-2)] hover:text-[var(--text-primary)] border-transparent",
  danger: "bg-transparent text-[var(--danger-fg)] hover:bg-[var(--danger-bg)] border-transparent",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-6 w-6",
  md: "h-8 w-8",
  lg: "h-9 w-9",
};

export function IconButton({
  variant = "ghost",
  size = "md",
  children,
  className,
  disabled,
  active,
  ...props
}: IconButtonProps) {
  return (
    <button
      disabled={disabled}
      className={clsx(
        "inline-flex items-center justify-center border transition-colors duration-100",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        "rounded-[6px] select-none shrink-0",
        variantStyles[variant],
        sizeStyles[size],
        active && "bg-[var(--bg-surface-2)] text-[var(--text-primary)]",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
