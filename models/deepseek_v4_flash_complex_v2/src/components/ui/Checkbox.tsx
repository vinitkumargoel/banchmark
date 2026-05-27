/* file: src/components/ui/Checkbox.tsx */

import { type InputHTMLAttributes, forwardRef } from 'react';
import clsx from 'clsx';
import { Check } from 'lucide-react';

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, className, id, checked, ...props }, ref) => {
    const checkId = id || `cb-${label?.toLowerCase().replace(/\s+/g, '-')}`;
    return (
      <label htmlFor={checkId} className={clsx('inline-flex items-center gap-2 cursor-pointer', className)}>
        <div className="relative flex items-center justify-center">
          <input
            ref={ref}
            id={checkId}
            type="checkbox"
            checked={checked}
            className="sr-only"
            {...props}
          />
          <div
            className={clsx(
              'w-4 h-4 border rounded-[4px] flex items-center justify-center transition-colors',
              checked
                ? 'bg-[var(--accent)] border-[var(--accent)]'
                : 'border-[var(--border)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]',
            )}
          >
            {checked && <Check size={12} className="text-[var(--accent-fg)]" strokeWidth={3} />}
          </div>
        </div>
        {label && <span className="text-[13px] text-[var(--text-primary)]">{label}</span>}
      </label>
    );
  },
);
Checkbox.displayName = 'Checkbox';