/* file: src/components/ui/Switch.tsx */

import { type InputHTMLAttributes, forwardRef } from 'react';
import clsx from 'clsx';

interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  ({ label, className, id, checked, ...props }, ref) => {
    const switchId = id || `sw-${label?.toLowerCase().replace(/\s+/g, '-')}`;
    return (
      <label htmlFor={switchId} className={clsx('inline-flex items-center gap-2 cursor-pointer', className)}>
        <div className="relative">
          <input
            ref={ref}
            id={switchId}
            type="checkbox"
            checked={checked}
            className="sr-only"
            {...props}
          />
          <div
            className={clsx(
              'w-9 h-5 rounded-full transition-colors',
              checked ? 'bg-[var(--accent)]' : 'bg-[var(--border)]',
            )}
          >
            <div
              className={clsx(
                'w-4 h-4 rounded-full bg-white transition-transform mt-[2px]',
                checked ? 'translate-x-[18px]' : 'translate-x-[2px]',
              )}
            />
          </div>
        </div>
        {label && <span className="text-[13px] text-[var(--text-primary)]">{label}</span>}
      </label>
    );
  },
);
Switch.displayName = 'Switch';