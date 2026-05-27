import type { FrameworkKey } from "../../types";
import { FRAMEWORK_NAMES } from "../../types";
import { clsx } from "clsx";

const FRAMEWORK_COLORS: Record<FrameworkKey, string> = {
  soc2: "bg-[var(--info-bg)] text-[var(--info-fg)] border-[var(--info-fg)]/20",
  iso27001: "bg-[var(--success-bg)] text-[var(--success-fg)] border-[var(--success-fg)]/20",
  hipaa: "bg-[var(--warning-bg)] text-[var(--warning-fg)] border-[var(--warning-fg)]/20",
  gdpr: "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-900/20 dark:text-purple-300 dark:border-purple-700/30",
  pci_dss: "bg-[var(--danger-bg)] text-[var(--danger-fg)] border-[var(--danger-fg)]/20",
};

interface FrameworkChipProps {
  framework: FrameworkKey;
  size?: "sm" | "md";
}

export function FrameworkChip({ framework, size = "sm" }: FrameworkChipProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center font-medium border rounded-[4px] whitespace-nowrap",
        size === "sm" ? "px-1.5 py-px text-[10px]" : "px-2 py-0.5 text-xs",
        FRAMEWORK_COLORS[framework]
      )}
    >
      {FRAMEWORK_NAMES[framework]}
    </span>
  );
}

interface FrameworkChipStackProps {
  frameworks: FrameworkKey[];
  max?: number;
}

export function FrameworkChipStack({ frameworks, max = 2 }: FrameworkChipStackProps) {
  const visible = frameworks.slice(0, max);
  const rest = frameworks.length - max;

  return (
    <div className="flex items-center gap-1 flex-wrap">
      {visible.map((f) => (
        <FrameworkChip key={f} framework={f} />
      ))}
      {rest > 0 && (
        <span className="inline-flex items-center px-1.5 py-px text-[10px] font-medium rounded-[4px] bg-[var(--bg-surface-2)] text-[var(--text-tertiary)] border border-[var(--border)]">
          +{rest}
        </span>
      )}
    </div>
  );
}
