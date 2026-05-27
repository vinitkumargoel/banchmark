import { Plus, X } from 'lucide-react';
import clsx from 'clsx';

interface SavedView {
  id: string;
  name: string;
}

interface SavedViewsTabsProps {
  views: SavedView[];
  activeViewId: string;
  onViewChange: (id: string) => void;
  onSaveView?: (name: string) => void;
  onDeleteView?: (id: string) => void;
}

export function SavedViewsTabs({
  views,
  activeViewId,
  onViewChange,
  onSaveView,
  onDeleteView,
}: SavedViewsTabsProps) {
  return (
    <div className="flex items-center gap-0 border-b border-[var(--border-subtle)]">
      {views.map((view) => (
        <div
          key={view.id}
          className={clsx(
            'group flex items-center gap-1 px-3 py-2 text-[13px] font-medium border-b-2 -mb-px transition-colors cursor-pointer',
            activeViewId === view.id
              ? 'border-[var(--accent)] text-[var(--text-primary)]'
              : 'border-transparent text-[var(--text-tertiary)] hover:text-[var(--text-secondary)]',
          )}
          onClick={() => onViewChange(view.id)}
        >
          {view.name}
          {onDeleteView && view.id !== 'all' && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDeleteView(view.id);
              }}
              className="opacity-0 group-hover:opacity-100 transition-opacity ml-1"
              aria-label={`Delete view ${view.name}`}
            >
              <X className="h-3 w-3" />
            </button>
          )}
        </div>
      ))}
      {onSaveView && (
        <button
          onClick={() => {
            const name = prompt('View name:');
            if (name) onSaveView(name);
          }}
          className="flex items-center gap-1 px-2 py-2 text-[13px] text-[var(--text-tertiary)] hover:text-[var(--text-secondary)] transition-colors"
        >
          <Plus className="h-3.5 w-3.5" />
          Save view
        </button>
      )}
    </div>
  );
}
