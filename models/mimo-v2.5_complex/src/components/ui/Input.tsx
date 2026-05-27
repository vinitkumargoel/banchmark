import { forwardRef, type InputHTMLAttributes } from 'react';
import clsx from 'clsx';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, ...props }, ref) => (
    <input
      ref={ref}
      className={clsx(
        'h-8 w-full rounded-[6px] border bg-[var(--bg-surface)] px-3 text-[13px]',
        'text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]',
        'outline-none transition-colors duration-150',
        'focus:border-[var(--focus-ring)] focus:ring-2 focus:ring-[var(--focus-ring)]/20',
        error
          ? 'border-[var(--danger-fg)]'
          : 'border-[var(--border)] hover:border-[var(--border-strong)]',
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = 'Input';
