import clsx from 'clsx';

type StatusVariant = 'success' | 'warning' | 'danger' | 'info' | 'muted';

interface StatusDotProps {
  variant: StatusVariant;
  className?: string;
}

const variantStyles: Record<StatusVariant, string> = {
  success: 'bg-[var(--success-fg)]',
  warning: 'bg-[var(--warning-fg)]',
  danger: 'bg-[var(--danger-fg)]',
  info: 'bg-[var(--info-fg)]',
  muted: 'bg-[var(--text-disabled)]',
};

export function StatusDot({ variant, className }: StatusDotProps) {
  return (
    <span
      className={clsx('inline-block h-2 w-2 rounded-full shrink-0', variantStyles[variant], className)}
      aria-hidden="true"
    />
  );
}
