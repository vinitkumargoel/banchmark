/* file: src/components/ui/Progress.tsx */

import { type HTMLAttributes, forwardRef } from 'react';
import clsx from 'clsx';

interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
  size?: 'sm' | 'md';
  variant?: 'default' | 'success' | 'warning' | 'danger';
}

const variantColors = {
  default: 'bg-[var(--accent)]',
  success: 'bg-[var(--success-fg)]',
  warning: 'bg-[var(--warning-fg)]',
  danger: 'bg-[var(--danger-fg)]',
};

export const Progress = forwardRef<HTMLDivElement, ProgressProps>(
  ({ value, max = 100, size = 'sm', variant = 'default', className, ...props }, ref) => {
    const pct = Math.min(Math.round((value / max) * 100), 100);
    return (
      <div
        ref={ref}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        className={clsx(
          'w-full bg-[var(--bg-surface-2)] radius-chip overflow-hidden',
          size === 'sm' ? 'h-1.5' : 'h-2.5',
          className,
        )}
        {...props}
      >
        <div
          className={clsx('h-full radius-chip transition-all duration-300', variantColors[variant])}
          style={{ width: `${pct}%` }}
        />
      </div>
    );
  },
);
Progress.displayName = 'Progress';