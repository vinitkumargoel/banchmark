import { clsx } from "clsx";

interface ProgressProps {
  value: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  size?: "sm" | "md";
  variant?: "default" | "success" | "warning" | "danger";
  className?: string;
}

const variantBar: Record<string, string> = {
  default: "bg-[var(--accent)]",
  success: "bg-[var(--success-fg)]",
  warning: "bg-[var(--warning-fg)]",
  danger: "bg-[var(--danger-fg)]",
};

const sizeHeight = {
  sm: "h-1",
  md: "h-2",
};

export function Progress({
  value,
  max = 100,
  label,
  showValue = false,
  size = "md",
  variant = "default",
  className,
}: ProgressProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className={clsx("flex flex-col gap-1", className)}>
      {(label ?? showValue) && (
        <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
          {label && <span>{label}</span>}
          {showValue && <span>{Math.round(pct)}%</span>}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={label}
        className={clsx(
          "w-full bg-[var(--bg-surface-2)] rounded-full overflow-hidden",
          sizeHeight[size]
        )}
      >
        <div
          className={clsx("h-full rounded-full transition-all duration-300", variantBar[variant])}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
