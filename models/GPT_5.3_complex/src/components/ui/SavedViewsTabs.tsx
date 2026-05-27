import { Plus } from "lucide-react";

interface ViewItem {
  id: string;
  name: string;
}

interface SavedViewsTabsProps {
  items: ViewItem[];
  active: string;
  onChange: (id: string) => void;
  onSaveCurrent: () => void;
}

export function SavedViewsTabs({ items, active, onChange, onSaveCurrent }: SavedViewsTabsProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onChange(item.id)}
          className={`rounded-[6px] border px-2 py-1 text-sm ${
            item.id === active
              ? "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
              : "border-[var(--border-subtle)] text-[var(--text-secondary)]"
          }`}
        >
          {item.name}
        </button>
      ))}
      <button type="button" onClick={onSaveCurrent} className="inline-flex items-center gap-1 text-sm text-[var(--text-secondary)]">
        <Plus className="h-4 w-4" />
        Save current view
      </button>
    </div>
  );
}
