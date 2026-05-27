/* file: src/components/ui/Textarea.tsx */

import { type TextareaHTMLAttributes, forwardRef } from 'react';
import clsx from 'clsx';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className, id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label htmlFor={inputId} className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--text-secondary)]">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={inputId}
          className={clsx(
            'min-h-[80px] px-2.5 py-2 text-[13px] bg-[var(--bg-surface)] border radius-input resize-y',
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
Textarea.displayName = 'Textarea';