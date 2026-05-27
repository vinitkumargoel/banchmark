import clsx from 'clsx';

interface ProgressProps {
  value: number;
  max?: number;
  size?: 'sm' | 'md';
  variant?: 'default' | 'success' | 'warning' | 'danger';
  className?: string;
  showLabel?: boolean;
}

const variantColors = {
  default: 'bg-[var(--accent)]',
  success: 'bg-[var(--success-fg)]',
  warning: 'bg-[var(--warning-fg)]',
  danger: 'bg-[var(--danger-fg)]',
} as const;

const sizeHeights = {
  sm: 'h-1',
  md: 'h-2',
} as const;

export function Progress({
  value,
  max = 100,
  size = 'md',
  variant = 'default',
  className,
  showLabel = false,
}: ProgressProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className={clsx('flex items-center gap-2', className)}>
      <div
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        className={clsx(
          'flex-1 rounded-full bg-[var(--bg-surface-2)] overflow-hidden',
          sizeHeights[size],
        )}
      >
        <div
          className={clsx('h-full rounded-full transition-all duration-300', variantColors[variant])}
          style={{ width: `${pct}%` }}
        />
      </div>
      {showLabel && (
        <span className="text-[11px] font-medium text-[var(--text-secondary)] tabular-nums w-9 text-right">
          {Math.round(pct)}%
        </span>
      )}
    </div>
  );
}
