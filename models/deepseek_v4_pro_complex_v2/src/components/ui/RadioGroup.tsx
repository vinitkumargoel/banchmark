// file: src/components/ui/RadioGroup.tsx
import { type ReactNode } from "react";
import clsx from "clsx";

interface RadioOption<T extends string = string> {
  value: T;
  label: ReactNode;
}

interface RadioGroupProps<T extends string = string> {
  options: RadioOption<T>[];
  value: T;
  onChange: (value: T) => void;
  name: string;
  className?: string;
}

export function RadioGroup<T extends string = string>({
  options,
  value,
  onChange,
  name,
  className,
}: RadioGroupProps<T>) {
  return (
    <div className={clsx("flex flex-col gap-2", className)}>
      {options.map((opt) => (
        <label
          key={opt.value}
          className="inline-flex items-center gap-2 cursor-pointer select-none text-[13px] text-text-primary"
        >
          <input
            type="radio"
            name={name}
            value={opt.value}
            checked={value === opt.value}
            onChange={() => onChange(opt.value)}
            className="sr-only peer"
          />
          <span
            className={clsx(
              "flex h-4 w-4 items-center justify-center rounded-full border transition-colors",
              "peer-checked:border-accent peer-checked:border-[5px] peer-checked:border-accent",
              "peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--focus-ring)] peer-focus-visible:ring-offset-1",
              "border-border hover:border-border-strong"
            )}
          />
          <span>{opt.label}</span>
        </label>
      ))}
    </div>
  );
}