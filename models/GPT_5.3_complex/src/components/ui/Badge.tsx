import type { HTMLAttributes } from "react";
import { cn } from "./helpers";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: "default" | "success" | "warning" | "danger" | "info";
}

export function Badge({ tone = "default", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[4px] px-2 py-0.5 text-xs font-medium",
        tone === "default" && "bg-[var(--bg-surface-2)] text-[var(--text-secondary)]",
        tone === "success" && "bg-[var(--success-bg)] text-[var(--success-fg)]",
        tone === "warning" && "bg-[var(--warning-bg)] text-[var(--warning-fg)]",
        tone === "danger" && "bg-[var(--danger-bg)] text-[var(--danger-fg)]",
        tone === "info" && "bg-[var(--info-bg)] text-[var(--info-fg)]",
        className
      )}
      {...props}
    />
  );
}
