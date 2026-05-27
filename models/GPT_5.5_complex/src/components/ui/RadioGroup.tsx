import clsx from "clsx";

type Option = { value: string; label: string };
type Props = { value: string; options: Option[]; onChange: (value: string) => void; label: string };

export function RadioGroup({ value, options, onChange, label }: Props) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex rounded-md border border-[var(--border)] p-0.5">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="radio"
          aria-checked={value === option.value}
          onClick={() => onChange(option.value)}
          className={clsx("h-8 rounded px-2 text-sm", value === option.value ? "bg-[var(--accent)] text-[var(--accent-fg)]" : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)]")}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
