import { type InputHTMLAttributes } from 'react';
import { cx } from '@/lib/classNames';

export function Checkbox({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      type="checkbox"
      className={cx('h-4 w-4 cursor-pointer rounded border border-[var(--border)] accent-current', className)}
      {...props}
    />
  );
}
