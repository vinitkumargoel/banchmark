import { cloneElement, isValidElement, type ButtonHTMLAttributes, forwardRef, type ReactElement, type ReactNode } from 'react';
import { cx } from '@/lib/classNames';

type Variant = 'primary' | 'secondary' | 'danger' | 'ghost';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  children: ReactNode;
  loading?: boolean;
  asChild?: boolean;
}

const styles: Record<Variant, string> = {
  primary:
    'bg-[var(--accent)] text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] focus-visible:focus-visible',
  secondary: 'border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-primary)]',
  danger: 'bg-[var(--danger-bg)] text-[var(--danger-fg)] hover:opacity-90',
  ghost: 'bg-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)]',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', children, loading, disabled, asChild = false, ...props }, ref) => {
    const shared = cx(
      'inline-flex h-9 min-w-16 items-center justify-center rounded-md px-3 text-sm font-medium transition focus-visible:outline-none',
      'focus-visible:ring-2 ring-[var(--focus-ring)]',
      styles[variant],
      disabled || loading ? 'opacity-50' : '',
      className,
    );

    const base = {
      className: shared,
      'aria-disabled': disabled || loading || undefined,
      ...(disabled || loading ? { onClick: undefined } : {}),
      ...(props as ButtonHTMLAttributes<HTMLButtonElement>),
      disabled: disabled || loading,
    };

    if (asChild) {
      if (!isValidElement(children)) {
        return null;
      }
      return cloneElement(children as ReactElement, base);
    }

    return (
      <button ref={ref} {...base}>
        {loading ? (
          <span className="inline-block h-4 w-4 animate-spin rounded-full border border-current border-t-transparent" />
        ) : (
          children
        )}
      </button>
    );
  },
);

Button.displayName = 'Button';
