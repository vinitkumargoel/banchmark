import clsx from "clsx";

interface ProgressProps {
  value: number;
  max?: number;
  className?: string;
  size?: "sm" | "md";
}

export function Progress({ value, max = 100, className, size = "sm" }: ProgressProps) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      className={clsx(
        "w-full rounded-full bg-[var(--bg-surface-2)] overflow-hidden",
        size === "sm" ? "h-1.5" : "h-2",
        className
      )}
    >
      <div
        className="h-full rounded-full bg-[var(--accent)] transition-all duration-300"
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}
