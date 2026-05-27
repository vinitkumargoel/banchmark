// file: src/components/ui/Progress.tsx
import clsx from "clsx";

interface ProgressProps {
  value: number;
  max?: number;
  size?: "sm" | "md";
  color?: "accent" | "success" | "warning" | "danger";
  className?: string;
}

const colorMap = {
  accent: "bg-accent",
  success: "bg-[var(--success-fg)]",
  warning: "bg-[var(--warning-fg)]",
  danger: "bg-[var(--danger-fg)]",
};

export function Progress({
  value,
  max = 100,
  size = "sm",
  color = "accent",
  className,
}: ProgressProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      className={clsx(
        "w-full rounded-full bg-bg-surface-2 overflow-hidden",
        size === "sm" && "h-1.5",
        size === "md" && "h-2.5",
        className
      )}
    >
      <div
        className={clsx("h-full rounded-full transition-all duration-300", colorMap[color])}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
