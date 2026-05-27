import { forwardRef, type TextareaHTMLAttributes } from 'react';
import clsx from 'clsx';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, ...props }, ref) => (
    <textarea
      ref={ref}
      className={clsx(
        'w-full rounded-[6px] border bg-[var(--bg-surface)] px-3 py-2 text-[13px]',
        'text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]',
        'outline-none transition-colors duration-150 resize-y min-h-[80px]',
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
Textarea.displayName = 'Textarea';
