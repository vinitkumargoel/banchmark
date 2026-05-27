import type { SavedView } from "@/types/domain";
import { Button } from "@/components/ui/Button";
import { Tabs } from "@/components/ui/Tabs";

interface SavedViewsTabsProps {
  value: string;
  onChange: (value: string) => void;
  views: SavedView[];
  onSave: () => void;
}

export function SavedViewsTabs({ value, onChange, views, onSave }: SavedViewsTabsProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <Tabs
        value={value}
        onChange={onChange}
        items={views.map((view) => ({ label: view.label, value: view.id }))}
      />
      <Button tone="secondary" onClick={onSave}>
        Save current view
      </Button>
    </div>
  );
}
