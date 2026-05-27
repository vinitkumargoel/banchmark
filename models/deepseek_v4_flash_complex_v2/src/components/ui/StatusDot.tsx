/* file: src/components/ui/StatusDot.tsx */

import { type HTMLAttributes, forwardRef } from 'react';
import clsx from 'clsx';

interface StatusDotProps extends HTMLAttributes<HTMLSpanElement> {
  color: string;
  label?: string;
}

export const StatusDot = forwardRef<HTMLSpanElement, StatusDotProps>(
  ({ color, label, className, ...props }, ref) => (
    <span
      ref={ref}
      role="img"
      aria-label={label}
      className={clsx('inline-block w-2 h-2 rounded-full flex-shrink-0', className)}
      style={{ backgroundColor: color }}
      {...props}
    />
  ),
);
StatusDot.displayName = 'StatusDot';