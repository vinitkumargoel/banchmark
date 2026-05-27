import { cn } from "./helpers";

interface TabItem {
  key: string;
  label: string;
}

interface TabsProps {
  tabs: TabItem[];
  value: string;
  onChange: (value: string) => void;
}

export function Tabs({ tabs, value, onChange }: TabsProps) {
  return (
    <div className="inline-flex rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface)] p-1">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          type="button"
          onClick={() => onChange(tab.key)}
          className={cn(
            "rounded-[4px] px-2.5 py-1 text-sm",
            tab.key === value ? "bg-[var(--bg-surface-2)] text-[var(--text-primary)]" : "text-[var(--text-secondary)]"
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
