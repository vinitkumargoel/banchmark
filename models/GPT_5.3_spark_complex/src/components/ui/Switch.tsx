import { type ChangeEvent } from 'react';
import { cx } from '@/lib/classNames';

interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function Switch({ checked, onChange }: SwitchProps) {
  const handle = (event: ChangeEvent<HTMLInputElement>) => onChange(event.target.checked);
  return (
    <label className="relative inline-flex h-5 w-9 cursor-pointer items-center">
      <input type="checkbox" checked={checked} onChange={handle} className="peer sr-only" />
      <span
        className={cx(
          'h-5 w-9 rounded-full border border-[var(--border)] bg-[var(--bg-surface-2)] transition',
          'peer-checked:bg-[var(--accent)]',
        )}
      >
        <span
          className={cx(
            'mt-[3px] ml-[3px] block h-3 w-3 rounded-full bg-[var(--text-primary)] transition',
            checked ? 'translate-x-4' : '',
          )}
        />
      </span>
    </label>
  );
}
