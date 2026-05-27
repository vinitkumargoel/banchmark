import { createContext, useContext, type ReactNode } from 'react';
import clsx from 'clsx';

interface RadioGroupContextValue {
  name: string;
  value: string | undefined;
  onChange: (value: string) => void;
}

const RadioGroupContext = createContext<RadioGroupContextValue>({
  name: '',
  value: undefined,
  onChange: () => {},
});

interface RadioGroupProps {
  name: string;
  value?: string;
  onChange: (value: string) => void;
  children: ReactNode;
  className?: string;
}

export function RadioGroup({ name, value, onChange, children, className }: RadioGroupProps) {
  return (
    <RadioGroupContext.Provider value={{ name, value, onChange }}>
      <div role="radiogroup" className={clsx('flex flex-col gap-1', className)}>
        {children}
      </div>
    </RadioGroupContext.Provider>
  );
}

interface RadioProps {
  value: string;
  children: ReactNode;
  disabled?: boolean;
  className?: string;
}

export function Radio({ value, children, disabled, className }: RadioProps) {
  const ctx = useContext(RadioGroupContext);
  const checked = ctx.value === value;

  return (
    <label
      className={clsx(
        'inline-flex items-center gap-2 cursor-pointer',
        disabled && 'opacity-40 cursor-not-allowed',
        className,
      )}
    >
      <span className="relative flex items-center justify-center">
        <input
          type="radio"
          name={ctx.name}
          value={value}
          checked={checked}
          disabled={disabled}
          onChange={() => ctx.onChange(value)}
          className="peer sr-only"
        />
        <span
          className={clsx(
            'h-4 w-4 rounded-full border border-[var(--border)] bg-[var(--bg-surface)]',
            'flex items-center justify-center transition-colors duration-150',
            'peer-checked:border-[var(--accent)]',
            'peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--focus-ring)] peer-focus-visible:ring-offset-2',
          )}
        >
          {checked && <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />}
        </span>
      </span>
      <span className="text-[13px] text-[var(--text-primary)]">{children}</span>
    </label>
  );
}
