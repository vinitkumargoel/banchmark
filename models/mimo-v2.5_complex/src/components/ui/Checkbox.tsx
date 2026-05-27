import { forwardRef, type InputHTMLAttributes } from 'react';
import { Check } from 'lucide-react';
import clsx from 'clsx';

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, className, ...props }, ref) => (
    <label className={clsx('inline-flex items-center gap-2 cursor-pointer', className)}>
      <span className="relative flex items-center justify-center">
        <input
          ref={ref}
          type="checkbox"
          className="peer sr-only"
          {...props}
        />
        <span
          className={clsx(
            'h-4 w-4 rounded border border-[var(--border)] bg-[var(--bg-surface)]',
            'flex items-center justify-center transition-colors duration-150',
            'peer-checked:bg-[var(--accent)] peer-checked:border-[var(--accent)]',
            'peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--focus-ring)] peer-focus-visible:ring-offset-2',
            'peer-disabled:opacity-40',
          )}
        >
          <Check className="h-3 w-3 text-[var(--accent-fg)] opacity-0 peer-checked:opacity-100 transition-opacity" />
        </span>
      </span>
      {label && <span className="text-[13px] text-[var(--text-primary)]">{label}</span>}
    </label>
  ),
);
Checkbox.displayName = 'Checkbox';
