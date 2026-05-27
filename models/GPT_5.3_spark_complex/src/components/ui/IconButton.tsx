import { type ButtonHTMLAttributes, forwardRef, type ReactNode } from 'react';
import { cx } from '@/lib/classNames';

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  label: string;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, label, children, ...props }, ref) => (
    <button
      ref={ref}
      aria-label={label}
      className={cx(
        'grid h-9 w-9 place-items-center rounded-md border border-[var(--border)] bg-[var(--bg-surface)]',
        'text-[var(--text-secondary)] transition hover:bg-[var(--bg-surface-2)]',
        'focus-visible:outline-none focus-visible:ring-2 ring-[var(--focus-ring)]',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  ),
);

IconButton.displayName = 'IconButton';
