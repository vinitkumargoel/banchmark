import { Button, Tabs } from "@/components/ui";
import type { SavedView } from "@/types";

export function SavedViewsTabs({ views, activeId, onSelect, onSave }: { views: SavedView[]; activeId: string; onSelect: (id: string) => void; onSave: () => void }): JSX.Element {
  const tabs = views.map((view) => ({ id: view.id, label: view.label }));
  return <div className="flex flex-wrap items-center justify-between gap-2"><Tabs tabs={tabs} activeId={activeId} onChange={onSelect} /><Button tone="secondary" size="sm" onClick={onSave}>Save current view</Button></div>;
}
