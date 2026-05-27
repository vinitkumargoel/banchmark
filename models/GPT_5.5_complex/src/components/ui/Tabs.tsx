import clsx from "clsx";

type Tab = { value: string; label: string };
type Props = { tabs: Tab[]; value: string; onChange: (value: string) => void };

export function Tabs({ tabs, value, onChange }: Props) {
  return (
    <div className="flex gap-1 border-b border-[var(--border-subtle)]">
      {tabs.map((tab) => (
        <button
          type="button"
          key={tab.value}
          onClick={() => onChange(tab.value)}
          className={clsx("border-b-2 px-3 py-2 text-sm font-medium", value === tab.value ? "border-[var(--accent)] text-[var(--text-primary)]" : "border-transparent text-[var(--text-secondary)]")}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
