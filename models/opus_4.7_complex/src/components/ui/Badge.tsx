// file: src/components/ui/Badge.tsx
import { type HTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export type BadgeTone = "neutral" | "accent" | "success" | "warning" | "danger" | "info";

const TONE: Record<BadgeTone, string> = {
  neutral: "bg-surface-2 text-secondary border-subtle",
  accent: "bg-surface-2 text-primary border-default",
  success: "bg-success-soft text-success border-success/25",
  warning: "bg-warning-soft text-warning border-warning/25",
  danger: "bg-danger-soft text-danger border-danger/25",
  info: "bg-info-soft text-info border-info/25",
};

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  leadingDot?: boolean;
  children: ReactNode;
}

export function Badge({ tone = "neutral", leadingDot = false, className, children, ...rest }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-chip border px-1.5 py-0.5 text-[11px] font-medium leading-none whitespace-nowrap",
        TONE[tone],
        className,
      )}
      {...rest}
    >
      {leadingDot && <span className="size-1.5 rounded-full bg-current" aria-hidden />}
      {children}
    </span>
  );
}
