import { cn } from "@/lib/cn";

interface TabItem {
  label: string;
  value: string;
}

interface TabsProps {
  value: string;
  onChange: (value: string) => void;
  items: TabItem[];
}

export function Tabs({ value, onChange, items }: TabsProps) {
  return (
    <div className="inline-flex gap-1 rounded-[var(--radius-control)] bg-[var(--bg-surface-2)] p-1">
      {items.map((item) => (
        <button
          key={item.value}
          type="button"
          role="tab"
          aria-selected={value === item.value}
          onClick={() => onChange(item.value)}
          className={cn(
            "focus-ring rounded-[var(--radius-chip)] px-3 py-1.5 text-sm",
            value === item.value
              ? "bg-[var(--bg-surface)] text-[var(--text-primary)]"
              : "text-[var(--text-secondary)]",
          )}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
