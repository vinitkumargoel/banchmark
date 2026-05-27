/* file: src/components/ui/RadioGroup.tsx */

import { type InputHTMLAttributes, forwardRef } from 'react';
import clsx from 'clsx';

interface RadioOption {
  value: string;
  label: string;
}

interface RadioGroupProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'value'> {
  label?: string;
  options: RadioOption[];
  value?: string;
  name: string;
}

export const RadioGroup = forwardRef<HTMLInputElement, RadioGroupProps>(
  ({ label, options, value, name, className, onChange, ...props }, ref) => (
    <fieldset className={clsx('flex flex-col gap-2', className)}>
      {label && (
        <legend className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--text-secondary)] mb-1">
          {label}
        </legend>
      )}
      {options.map((opt) => (
        <label key={opt.value} className="inline-flex items-center gap-2 cursor-pointer">
          <div className="relative flex items-center justify-center">
            <input
              ref={ref}
              type="radio"
              name={name}
              value={opt.value}
              checked={value === opt.value}
              onChange={onChange}
              className="sr-only"
              {...props}
            />
            <div
              className={clsx(
                'w-4 h-4 rounded-full border flex items-center justify-center transition-colors',
                value === opt.value
                  ? 'border-[var(--accent)]'
                  : 'border-[var(--border)] hover:border-[var(--border-strong)]',
              )}
            >
              {value === opt.value && (
                <div className="w-2 h-2 rounded-full bg-[var(--accent)]" />
              )}
            </div>
          </div>
          <span className="text-[13px] text-[var(--text-primary)]">{opt.label}</span>
        </label>
      ))}
    </fieldset>
  ),
);
RadioGroup.displayName = 'RadioGroup';