import clsx from "clsx";

interface RadioOption {
  value: string;
  label: string;
}

interface RadioGroupProps {
  options: RadioOption[];
  value: string;
  onChange: (value: string) => void;
  name: string;
  label?: string;
  className?: string;
}

export function RadioGroup({
  options,
  value,
  onChange,
  name,
  label,
  className,
}: RadioGroupProps) {
  return (
    <fieldset className={clsx("flex flex-col gap-2", className)}>
      {label && (
        <legend className="text-xs font-medium text-[var(--text-secondary)] uppercase tracking-[0.06em]">
          {label}
        </legend>
      )}
      {options.map((opt) => (
        <label
          key={opt.value}
          htmlFor={`${name}-${opt.value}`}
          className="inline-flex items-center gap-2 cursor-pointer select-none"
        >
          <span className="relative flex items-center justify-center w-4 h-4">
            <input
              type="radio"
              id={`${name}-${opt.value}`}
              name={name}
              value={opt.value}
              checked={value === opt.value}
              onChange={() => onChange(opt.value)}
              className={clsx(
                "peer w-4 h-4 rounded-full appearance-none",
                "border border-[var(--border)] bg-[var(--bg-surface)]",
                "checked:border-[var(--accent)] checked:border-[3px]",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
              )}
            />
          </span>
          <span className="text-sm text-[var(--text-primary)]">{opt.label}</span>
        </label>
      ))}
    </fieldset>
  );
}
