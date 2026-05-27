/* file: src/components/ui/Select.tsx */

import { type SelectHTMLAttributes, forwardRef } from 'react';
import clsx from 'clsx';
import { ChevronDown } from 'lucide-react';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, options, placeholder, className, id, ...props }, ref) => {
    const selectId = id || label?.toLowerCase().replace(/\s+/g, '-');
    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label htmlFor={selectId} className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--text-secondary)]">
            {label}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            className={clsx(
              'h-8 w-full px-2.5 pr-8 text-[13px] bg-[var(--bg-surface)] border radius-input appearance-none cursor-pointer',
              'text-[var(--text-primary)]',
              'focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)] focus:border-transparent',
              error ? 'border-[var(--danger-fg)]' : 'border-[var(--border)] hover:border-[var(--border-strong)]',
              className,
            )}
            {...props}
          >
            {placeholder && <option value="">{placeholder}</option>}
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
          <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--text-tertiary)]" />
        </div>
        {error && <span className="text-[11px] text-[var(--danger-fg)]">{error}</span>}
      </div>
    );
  },
);
Select.displayName = 'Select';