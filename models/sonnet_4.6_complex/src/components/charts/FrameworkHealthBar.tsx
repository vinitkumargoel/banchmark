import { clsx } from "clsx";
import type { ControlStatus, FrameworkKey } from "../../types";
import { FRAMEWORK_NAMES } from "../../types";

interface StatusCount {
  status: ControlStatus;
  count: number;
}

interface FrameworkHealthBarProps {
  frameworkKey: FrameworkKey;
  statusCounts: StatusCount[];
  total: number;
  className?: string;
}

const STATUS_COLORS: Record<ControlStatus, string> = {
  implemented: "bg-[var(--success-fg)]",
  in_progress: "bg-[var(--info-fg)]",
  needs_review: "bg-[var(--warning-fg)]",
  failing: "bg-[var(--danger-fg)]",
  not_started: "bg-[var(--border-strong)]",
};

const STATUS_LABELS: Record<ControlStatus, string> = {
  implemented: "Implemented",
  in_progress: "In Progress",
  needs_review: "Needs Review",
  failing: "Failing",
  not_started: "Not Started",
};

export function FrameworkHealthBar({
  frameworkKey,
  statusCounts,
  total,
  className,
}: FrameworkHealthBarProps) {
  const implementedCount = statusCounts.find((s) => s.status === "implemented")?.count ?? 0;
  const pct = total > 0 ? Math.round((implementedCount / total) * 100) : 0;

  return (
    <div className={clsx("flex flex-col gap-2", className)}>
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-[var(--text-primary)]">{FRAMEWORK_NAMES[frameworkKey]}</span>
        <span className="text-[var(--text-tertiary)]">{pct}% implemented</span>
      </div>
      <div className="flex h-2 rounded-full overflow-hidden bg-[var(--bg-surface-2)]">
        {statusCounts.map(({ status, count }) => {
          const width = total > 0 ? (count / total) * 100 : 0;
          if (width === 0) return null;
          return (
            <div
              key={status}
              className={clsx("h-full transition-all", STATUS_COLORS[status])}
              style={{ width: `${width}%` }}
              title={`${STATUS_LABELS[status]}: ${count}`}
            />
          );
        })}
      </div>
      <div className="flex flex-wrap gap-3">
        {statusCounts.filter((s) => s.count > 0).map(({ status, count }) => (
          <span key={status} className="flex items-center gap-1 text-[10px] text-[var(--text-tertiary)]">
            <span className={clsx("w-2 h-2 rounded-full", STATUS_COLORS[status])} />
            {STATUS_LABELS[status]} ({count})
          </span>
        ))}
      </div>
    </div>
  );
}
