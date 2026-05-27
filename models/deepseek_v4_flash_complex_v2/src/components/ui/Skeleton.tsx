/* file: src/components/ui/Skeleton.tsx */

import { type HTMLAttributes, forwardRef } from 'react';
import clsx from 'clsx';

interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'text' | 'circular' | 'rectangular';
  width?: string | number;
  height?: string | number;
}

export const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(
  ({ variant = 'text', width, height, className, ...props }, ref) => (
    <div
      ref={ref}
      className={clsx(
        'animate-pulse bg-[var(--bg-surface-2)]',
        variant === 'circular' && 'rounded-full',
        variant === 'rectangular' && 'radius-card',
        variant === 'text' && 'h-4 radius-input',
        className,
      )}
      style={{ width, height: height || (variant === 'text' ? undefined : height) }}
      aria-hidden="true"
      {...props}
    />
  ),
);
Skeleton.displayName = 'Skeleton';