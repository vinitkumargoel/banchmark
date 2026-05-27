import { type ChangeEvent, type SelectHTMLAttributes } from 'react';
import { cx } from '@/lib/classNames';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  onValueChange?: (value: string) => void;
}

export function Select({ className, onValueChange, onChange, children, ...props }: SelectProps) {
  const handle = (event: ChangeEvent<HTMLSelectElement>) => {
    onValueChange?.(event.target.value);
    onChange?.(event);
  };

  return (
    <select
      className={cx(
        'h-9 rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface)] px-2 text-sm',
        'focus-visible:outline-none focus-visible:ring-2 ring-[var(--focus-ring)]',
        className,
      )}
      onChange={handle}
      {...props}
    >
      {children}
    </select>
  );
}
