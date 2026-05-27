import { cn } from "@/lib/cn";
import { statusTone } from "@/lib/status";

interface BadgeProps {
  value: string;
  tone?: "success" | "warning" | "danger" | "info";
  className?: string;
}

const toneClasses = {
  success: "bg-[var(--success-bg)] text-[var(--success-fg)]",
  warning: "bg-[var(--warning-bg)] text-[var(--warning-fg)]",
  danger: "bg-[var(--danger-bg)] text-[var(--danger-fg)]",
  info: "bg-[var(--info-bg)] text-[var(--info-fg)]",
};

export function Badge({ value, tone, className }: BadgeProps) {
  const resolved = tone ?? statusTone(value);
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[var(--radius-chip)] px-2 py-0.5 text-[11px] font-medium",
        toneClasses[resolved],
        className,
      )}
    >
      {value}
    </span>
  );
}
