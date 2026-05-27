import { Plus } from "lucide-react";
import { useShallow } from "zustand/react/shallow";
import { useUiStore } from "../../stores/ui";
import { Button } from "./Button";

type View = { name: string; query: string };
type Props = { page: string; active: string; views: View[]; onSelect: (query: string) => void };

export function SavedViewsTabs({ page, active, views, onSelect }: Props) {
  const saved = useUiStore(useShallow((state) => state.savedViews.filter((view) => view.page === page)));
  const addSaved = useUiStore((state) => state.addSavedView);
  const all = [...views, ...saved.map((view) => ({ name: view.name, query: view.query }))];
  return (
    <div className="flex flex-wrap items-center gap-1">
      {all.map((view) => (
        <button key={view.name} type="button" onClick={() => onSelect(view.query)} className={`rounded-md px-3 py-1.5 text-sm ${active === view.query ? "bg-[var(--accent)] text-[var(--accent-fg)]" : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)]"}`}>
          {view.name}
        </button>
      ))}
      <Button size="sm" variant="ghost" icon={<Plus size={14} />} onClick={() => addSaved({ id: `sv-${page}-${Date.now()}`, page, name: "Saved view", query: active })}>Save current view</Button>
    </div>
  );
}
