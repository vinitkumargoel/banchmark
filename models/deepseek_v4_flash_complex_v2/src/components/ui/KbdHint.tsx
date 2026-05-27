/* file: src/components/ui/KbdHint.tsx */

import { type HTMLAttributes, forwardRef } from 'react';
import clsx from 'clsx';

interface KbdHintProps extends HTMLAttributes<HTMLSpanElement> {
  keys: string[];
}

export const KbdHint = forwardRef<HTMLSpanElement, KbdHintProps>(
  ({ keys, className, ...props }, ref) => (
    <span ref={ref} className={clsx('inline-flex items-center gap-0.5', className)} {...props}>
      {keys.map((key, i) => (
        <span
          key={i}
          className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] font-medium
            bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] rounded-[3px]
            text-[var(--text-tertiary)] font-mono"
        >
          {key}
        </span>
      ))}
    </span>
  ),
);
KbdHint.displayName = 'KbdHint';