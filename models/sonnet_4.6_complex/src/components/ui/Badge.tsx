import type { HTMLAttributes, ReactNode } from "react";
import { clsx } from "clsx";

export type BadgeVariant = "default" | "success" | "warning" | "danger" | "info" | "outline";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  children: ReactNode;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: "bg-[var(--bg-surface-2)] text-[var(--text-secondary)] border-[var(--border)]",
  success: "bg-[var(--success-bg)] text-[var(--success-fg)] border-transparent",
  warning: "bg-[var(--warning-bg)] text-[var(--warning-fg)] border-transparent",
  danger: "bg-[var(--danger-bg)] text-[var(--danger-fg)] border-transparent",
  info: "bg-[var(--info-bg)] text-[var(--info-fg)] border-transparent",
  outline: "bg-transparent text-[var(--text-secondary)] border-[var(--border)]",
};

export function Badge({ variant = "default", children, className, ...props }: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium border rounded-[4px] whitespace-nowrap",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
