import { cn } from "@/lib/cn";

interface Item {
  label: string;
  value: string;
}

interface RadioGroupProps {
  value: string;
  onChange: (value: string) => void;
  items: Item[];
}

export function RadioGroup({ value, onChange, items }: RadioGroupProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <button
          key={item.value}
          type="button"
          role="radio"
          aria-checked={value === item.value}
          onClick={() => onChange(item.value)}
          className={cn(
            "focus-ring rounded-[var(--radius-control)] border px-3 py-2 text-sm",
            value === item.value
              ? "border-[var(--accent)] bg-[var(--bg-surface-2)] text-[var(--text-primary)]"
              : "border-[var(--border-subtle)] text-[var(--text-secondary)]",
          )}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
