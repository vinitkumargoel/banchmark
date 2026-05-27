import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const tones = {
  neutral: "bg-[var(--bg-surface-2)] text-[var(--text-secondary)] border-[var(--border)]",
  success: "bg-[var(--success-bg)] text-[var(--success-fg)]",
  warning: "bg-[var(--warning-bg)] text-[var(--warning-fg)]",
  danger: "bg-[var(--danger-bg)] text-[var(--danger-fg)]",
  info: "bg-[var(--info-bg)] text-[var(--info-fg)]",
} as const;

export function Badge({ className, tone = "neutral", ...props }: HTMLAttributes<HTMLSpanElement> & { tone?: keyof typeof tones }): JSX.Element {
  return <span className={cn("inline-flex items-center gap-1 rounded-[var(--radius-chip)] border px-2 py-0.5 text-[11px] font-medium", tones[tone], className)} {...props} />;
}

export function StatusDot({ tone = "neutral" }: { tone?: keyof typeof tones | "success" | "warning" | "danger" | "info" }): JSX.Element {
  const map = {
    neutral: "bg-[var(--text-tertiary)]",
    success: "bg-[var(--success-fg)]",
    warning: "bg-[var(--warning-fg)]",
    danger: "bg-[var(--danger-fg)]",
    info: "bg-[var(--info-fg)]",
  } as const;
  return <span aria-hidden="true" className={cn("inline-block h-2 w-2 rounded-full", map[tone as keyof typeof map])} />;
}
