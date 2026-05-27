import { type TextareaHTMLAttributes, forwardRef } from 'react';
import { cx } from '@/lib/classNames';

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cx(
        'min-h-24 w-full rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface)]',
        'px-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]',
        'focus-visible:outline-none focus-visible:ring-2 ring-[var(--focus-ring)]',
        className,
      )}
      {...props}
    />
  ),
);

Textarea.displayName = 'Textarea';
