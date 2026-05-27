import type { RiskSeverity } from "../../types";
import { clsx } from "clsx";

const SEVERITY_STYLES: Record<RiskSeverity, string> = {
  critical: "bg-[var(--danger-bg)] text-[var(--severity-critical)] border-[var(--severity-critical)]/20",
  high: "bg-orange-50 text-[var(--severity-high)] border-orange-200 [data-theme=dark]_&:bg-orange-900/10 [data-theme=dark]_&:text-[var(--severity-high)]",
  medium: "bg-[var(--warning-bg)] text-[var(--severity-medium)] border-[var(--warning-fg)]/20",
  low: "bg-[var(--success-bg)] text-[var(--severity-low)] border-[var(--success-fg)]/20",
};

interface RiskScoreBadgeProps {
  score?: number;
  severity: RiskSeverity;
}

export function RiskScoreBadge({ score, severity }: RiskScoreBadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 px-2 py-0.5 text-xs font-medium border rounded-[4px]",
        SEVERITY_STYLES[severity]
      )}
    >
      {score !== undefined && <span className="font-mono">{score}</span>}
      <span className="capitalize">{severity}</span>
    </span>
  );
}

export function SeverityDot({ severity }: { severity: RiskSeverity }) {
  const colors: Record<RiskSeverity, string> = {
    critical: "bg-[var(--severity-critical)]",
    high: "bg-[var(--severity-high)]",
    medium: "bg-[var(--severity-medium)]",
    low: "bg-[var(--severity-low)]",
  };

  return (
    <span
      className={clsx("inline-block w-2 h-2 rounded-full shrink-0", colors[severity])}
      aria-label={severity}
    />
  );
}
