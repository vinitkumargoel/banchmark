/* file: src/components/ui/Input.tsx */

import { type InputHTMLAttributes, forwardRef } from 'react';
import clsx from 'clsx';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label htmlFor={inputId} className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--text-secondary)]">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={clsx(
            'h-8 px-2.5 text-[13px] bg-[var(--bg-surface)] border radius-input',
            'text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]',
            'focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)] focus:border-transparent',
            error ? 'border-[var(--danger-fg)]' : 'border-[var(--border)] hover:border-[var(--border-strong)]',
            className,
          )}
          {...props}
        />
        {error && <span className="text-[11px] text-[var(--danger-fg)]">{error}</span>}
      </div>
    );
  },
);
Input.displayName = 'Input';