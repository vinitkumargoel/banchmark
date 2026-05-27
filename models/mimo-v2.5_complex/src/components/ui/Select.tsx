import { forwardRef, type SelectHTMLAttributes } from 'react';
import { ChevronDown } from 'lucide-react';
import clsx from 'clsx';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  options: { value: string; label: string }[];
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ options, placeholder, className, ...props }, ref) => (
    <div className="relative">
      <select
        ref={ref}
        className={clsx(
          'h-8 w-full appearance-none rounded-[6px] border bg-[var(--bg-surface)]',
          'pl-3 pr-8 text-[13px] text-[var(--text-primary)]',
          'outline-none transition-colors duration-150',
          'focus:border-[var(--focus-ring)] focus:ring-2 focus:ring-[var(--focus-ring)]/20',
          'border-[var(--border)] hover:border-[var(--border-strong)]',
          className,
        )}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-tertiary)] pointer-events-none" />
    </div>
  ),
);
Select.displayName = 'Select';
