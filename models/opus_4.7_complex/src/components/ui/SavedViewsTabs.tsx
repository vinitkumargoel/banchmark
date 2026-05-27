// file: src/components/ui/SavedViewsTabs.tsx
import { useState } from "react";
import { Plus, X, Bookmark } from "lucide-react";
import { Popover } from "./Popover";
import { Input } from "./Input";
import { Button } from "./Button";
import { cn } from "@/lib/cn";

export interface ViewTab {
  id: string;
  name: string;
  removable?: boolean;
}

interface SavedViewsTabsProps {
  tabs: ViewTab[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onSaveCurrent?: (name: string) => void;
  onRemove?: (id: string) => void;
}

export function SavedViewsTabs({ tabs, activeId, onSelect, onSaveCurrent, onRemove }: SavedViewsTabsProps) {
  const [name, setName] = useState("");
  return (
    <div className="flex items-center gap-1 overflow-x-auto border-b border-subtle">
      {tabs.map((t) => {
        const active = t.id === activeId;
        return (
          <span key={t.id} className="group relative inline-flex shrink-0 items-center">
            <button
              type="button"
              onClick={() => onSelect(t.id)}
              className={cn(
                "-mb-px inline-flex items-center gap-1.5 whitespace-nowrap border-b-2 px-2.5 py-2 text-[13px] font-medium transition-colors",
                active ? "border-accent text-primary" : "border-transparent text-secondary hover:text-primary",
                t.removable && "pr-5",
              )}
            >
              {t.name}
            </button>
            {t.removable && onRemove && (
              <button
                type="button"
                aria-label={`Remove ${t.name} view`}
                onClick={() => onRemove(t.id)}
                className="absolute right-1 rounded p-0.5 text-tertiary opacity-0 hover:text-danger group-hover:opacity-100"
              >
                <X className="size-3" />
              </button>
            )}
          </span>
        );
      })}
      {onSaveCurrent && (
        <Popover
          placement="bottom-start"
          anchor={
            <button type="button" className="ml-1 inline-flex shrink-0 items-center gap-1 rounded-control px-2 py-1 text-[12px] font-medium text-secondary hover:text-primary">
              <Plus className="size-3.5" aria-hidden /> Save view
            </button>
          }
        >
          {({ close }) => (
            <div className="w-60 space-y-2 p-2">
              <p className="flex items-center gap-1.5 text-[12px] font-medium text-primary">
                <Bookmark className="size-3.5" aria-hidden /> Save current view
              </p>
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="View name" autoFocus />
              <Button
                variant="primary"
                size="sm"
                fullWidth
                disabled={!name.trim()}
                onClick={() => { onSaveCurrent(name.trim()); setName(""); close(); }}
              >
                Save view
              </Button>
            </div>
          )}
        </Popover>
      )}
    </div>
  );
}
