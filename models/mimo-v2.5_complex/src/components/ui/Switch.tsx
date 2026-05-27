import { forwardRef, type InputHTMLAttributes } from 'react';
import clsx from 'clsx';

interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  ({ label, className, ...props }, ref) => (
    <label className={clsx('inline-flex items-center gap-2 cursor-pointer', className)}>
      <span className="relative flex items-center">
        <input
          ref={ref}
          type="checkbox"
          className="peer sr-only"
          {...props}
        />
        <span
          className={clsx(
            'h-5 w-9 rounded-full bg-[var(--border)] transition-colors duration-200',
            'peer-checked:bg-[var(--accent)]',
            'peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--focus-ring)] peer-focus-visible:ring-offset-2',
            'peer-disabled:opacity-40',
          )}
        >
          <span
            className={clsx(
              'absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white',
              'transition-transform duration-200',
              'peer-checked:translate-x-4',
            )}
          />
        </span>
      </span>
      {label && <span className="text-[13px] text-[var(--text-primary)]">{label}</span>}
    </label>
  ),
);
Switch.displayName = 'Switch';
