import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { clsx } from "clsx";

interface EmptyStateProps {
  icon?: LucideIcon;
  headline: string;
  copy?: string;
  action?: ReactNode;
  className?: string;
  compact?: boolean;
}

export function EmptyState({ icon: Icon, headline, copy, action, className, compact = false }: EmptyStateProps) {
  return (
    <div
      className={clsx(
        "flex flex-col items-center justify-center text-center",
        compact ? "py-8 gap-2" : "py-16 gap-3",
        className
      )}
    >
      {Icon && (
        <div className={clsx(
          "rounded-full bg-[var(--bg-surface-2)] flex items-center justify-center",
          compact ? "w-10 h-10" : "w-14 h-14"
        )}>
          <Icon size={compact ? 18 : 24} className="text-[var(--text-tertiary)]" />
        </div>
      )}
      <div className="flex flex-col gap-1">
        <p className={clsx("font-medium text-[var(--text-primary)]", compact ? "text-sm" : "text-base")}>{headline}</p>
        {copy && <p className={clsx("text-[var(--text-tertiary)]", compact ? "text-xs" : "text-sm")}>{copy}</p>}
      </div>
      {action && <div className="mt-1">{action}</div>}
    </div>
  );
}
