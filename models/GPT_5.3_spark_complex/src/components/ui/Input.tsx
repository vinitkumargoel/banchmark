import { type InputHTMLAttributes, forwardRef } from 'react';
import { cx } from '@/lib/classNames';

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cx(
        'h-9 w-full rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface)]',
        'px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]',
        'focus-visible:outline-none focus-visible:ring-2 ring-[var(--focus-ring)]',
        className,
      )}
      {...props}
    />
  ),
);

Input.displayName = 'Input';
