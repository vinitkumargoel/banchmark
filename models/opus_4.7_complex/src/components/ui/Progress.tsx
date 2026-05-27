// file: src/components/ui/Progress.tsx
import { cn } from "@/lib/cn";

export type ProgressTone = "accent" | "success" | "warning" | "danger" | "info";

const TONE: Record<ProgressTone, string> = {
  accent: "bg-accent",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
  info: "bg-info",
};

interface ProgressProps {
  value: number;
  max?: number;
  tone?: ProgressTone;
  className?: string;
  "aria-label"?: string;
}

export function Progress({ value, max = 100, tone = "accent", className, "aria-label": label }: ProgressProps) {
  const pct = max <= 0 ? 0 : Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div
      className={cn("h-1.5 w-full overflow-hidden rounded-full bg-surface-2", className)}
      role="progressbar"
      aria-valuenow={Math.round(pct)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
    >
      <div className={cn("h-full rounded-full transition-[width] duration-200", TONE[tone])} style={{ width: `${pct}%` }} />
    </div>
  );
}
