import { type ReactNode, useState } from "react";
import clsx from "clsx";
import { Plus, X } from "lucide-react";

interface SavedView {
  id: string;
  name: string;
}

interface SavedViewsTabsProps {
  views: SavedView[];
  activeViewId: string;
  onViewChange: (viewId: string) => void;
  onSaveView?: (name: string) => void;
  onDeleteView?: (viewId: string) => void;
  children?: ReactNode;
  className?: string;
}

export function SavedViewsTabs({
  views,
  activeViewId,
  onViewChange,
  onSaveView,
  onDeleteView,
  children,
  className,
}: SavedViewsTabsProps) {
  const [isNaming, setIsNaming] = useState(false);
  const [newName, setNewName] = useState("");

  function handleSave() {
    if (newName.trim() && onSaveView) {
      onSaveView(newName.trim());
      setNewName("");
      setIsNaming(false);
    }
  }

  return (
    <div className={clsx("flex items-center gap-1 border-b border-[var(--border-subtle)]", className)}>
      {views.map((view) => (
        <button
          key={view.id}
          onClick={() => onViewChange(view.id)}
          className={clsx(
            "inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium",
            "border-b-2 -mb-px transition-colors duration-150",
            "focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--focus-ring)]",
            activeViewId === view.id
              ? "border-[var(--accent)] text-[var(--text-primary)]"
              : "border-transparent text-[var(--text-tertiary)] hover:text-[var(--text-secondary)] hover:border-[var(--border)]"
          )}
        >
          {view.name}
          {view.id !== "all" && onDeleteView && (
            <span
              role="button"
              tabIndex={0}
              aria-label={`Delete ${view.name} view`}
              className="inline-flex items-center justify-center w-4 h-4 rounded hover:bg-[var(--bg-surface-2)]"
              onClick={(e) => {
                e.stopPropagation();
                onDeleteView(view.id);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.stopPropagation();
                  onDeleteView(view.id);
                }
              }}
            >
              <X className="w-3 h-3" />
            </span>
          )}
        </button>
      ))}

      {isNaming ? (
        <div className="inline-flex items-center gap-1 px-2">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSave();
              if (e.key === "Escape") {
                setIsNaming(false);
                setNewName("");
              }
            }}
            placeholder="View name"
            className="h-6 w-24 px-2 text-xs border border-[var(--border)] rounded bg-[var(--bg-surface)] text-[var(--text-primary)] focus:outline-none"
            autoFocus
          />
          <button
            onClick={handleSave}
            className="text-xs text-[var(--accent)] hover:underline"
          >
            Save
          </button>
        </div>
      ) : (
        onSaveView && (
          <button
            onClick={() => setIsNaming(true)}
            className="inline-flex items-center gap-1 px-2 py-2 text-xs text-[var(--text-tertiary)] hover:text-[var(--text-secondary)]"
          >
            <Plus className="w-3 h-3" />
            Save view
          </button>
        )
      )}

      {children}
    </div>
  );
}
