// file: src/components/ui/SavedViewsTabs.tsx
import clsx from "clsx";
import { Plus } from "lucide-react";
import type { SavedView } from "../../types";
import { Button } from "./Button";

interface SavedViewsTabsProps {
  views: SavedView[];
  activeViewId: string;
  onSelectView: (viewId: string) => void;
  onSaveCurrent: () => void;
  className?: string;
}

export function SavedViewsTabs({
  views,
  activeViewId,
  onSelectView,
  onSaveCurrent,
  className,
}: SavedViewsTabsProps) {
  return (
    <div className={clsx("flex items-center gap-1", className)}>
      <div className="flex items-center gap-0.5">
        {views.map((view) => (
          <button
            key={view.id}
            onClick={() => onSelectView(view.id)}
            className={clsx(
              "px-2.5 py-1 text-[12px] font-medium rounded-[var(--radius-chip)] transition-colors",
              activeViewId === view.id
                ? "bg-accent text-accent-fg"
                : "text-text-secondary hover:text-text-primary hover:bg-bg-surface-2"
            )}
          >
            {view.name}
          </button>
        ))}
      </div>
      <Button
        size="sm"
        variant="ghost"
        onClick={onSaveCurrent}
        className="ml-1"
      >
        <Plus className="h-3 w-3" />
        Save view
      </Button>
    </div>
  );
}
