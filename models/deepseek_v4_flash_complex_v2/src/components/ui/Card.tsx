/* file: src/components/ui/Card.tsx */

import { type HTMLAttributes, forwardRef } from 'react';
import clsx from 'clsx';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padding?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ padding = true, className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={clsx(
        'bg-[var(--bg-surface)] border border-[var(--border-subtle)] radius-card',
        padding && 'p-[var(--card-padding,16px)]',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  ),
);
Card.displayName = 'Card';