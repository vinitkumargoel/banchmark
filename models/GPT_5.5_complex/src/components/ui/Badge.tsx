import clsx from "clsx";
import type { HTMLAttributes } from "react";

type Props = HTMLAttributes<HTMLSpanElement> & { tone?: "neutral" | "success" | "warning" | "danger" | "info" };

export function Badge({ tone = "neutral", className, ...props }: Props) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-xs font-medium",
        tone === "neutral" && "border-[var(--border)] bg-[var(--bg-surface-2)] text-[var(--text-secondary)]",
        tone === "success" && "border-transparent bg-[var(--success-bg)] text-[var(--success-fg)]",
        tone === "warning" && "border-transparent bg-[var(--warning-bg)] text-[var(--warning-fg)]",
        tone === "danger" && "border-transparent bg-[var(--danger-bg)] text-[var(--danger-fg)]",
        tone === "info" && "border-transparent bg-[var(--info-bg)] text-[var(--info-fg)]",
        className
      )}
      {...props}
    />
  );
}
