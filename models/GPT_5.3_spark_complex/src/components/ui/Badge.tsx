import type { HTMLAttributes } from 'react';
import { cx } from '@/lib/classNames';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: 'neutral' | 'success' | 'warning' | 'danger' | 'info';
}

export function Badge({ tone = 'neutral', className, children, ...props }: BadgeProps) {
  const toneClasses = {
    neutral: 'bg-[var(--bg-surface-2)] text-[var(--text-secondary)] border-[var(--border)]',
    success: 'bg-[var(--success-bg)] text-[var(--success-fg)] border-[var(--success-fg)]',
    warning: 'bg-[var(--warning-bg)] text-[var(--warning-fg)] border-[var(--warning-fg)]',
    danger: 'bg-[var(--danger-bg)] text-[var(--danger-fg)] border-[var(--danger-fg)]',
    info: 'bg-[var(--info-bg)] text-[var(--info-fg)] border-[var(--info-fg)]',
  };
  return (
    <span
      className={cx(
        'inline-flex items-center rounded-sm border px-2 py-0.5 text-[11px] font-semibold',
        toneClasses[tone],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
