import { type ReactNode } from "react";
import clsx from "clsx";

type BadgeVariant = "default" | "success" | "warning" | "danger" | "info" | "outline";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  default:
    "bg-[var(--bg-surface-2)] text-[var(--text-secondary)]",
  success:
    "bg-[var(--success-bg)] text-[var(--success-fg)]",
  warning:
    "bg-[var(--warning-bg)] text-[var(--warning-fg)]",
  danger:
    "bg-[var(--danger-bg)] text-[var(--danger-fg)]",
  info:
    "bg-[var(--info-bg)] text-[var(--info-fg)]",
  outline:
    "bg-transparent text-[var(--text-secondary)] border border-[var(--border)]",
};

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium rounded-[var(--radius-chip)]",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
