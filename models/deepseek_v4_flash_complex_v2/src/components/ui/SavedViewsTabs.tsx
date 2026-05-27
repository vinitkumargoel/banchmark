/* file: src/components/ui/SavedViewsTabs.tsx */

import clsx from 'clsx';

interface SavedView {
  id: string;
  name: string;
  filters: Record<string, unknown>;
}

interface SavedViewsTabsProps {
  defaultViews: SavedView[];
  customViews: SavedView[];
  activeView: string;
  onViewChange: (viewId: string) => void;
  onSaveCurrent?: () => void;
}

export function SavedViewsTabs({ defaultViews, customViews, activeView, onViewChange, onSaveCurrent }: SavedViewsTabsProps) {
  const allViews = [...defaultViews, ...customViews];

  return (
    <div className="flex items-center gap-1 border-b border-[var(--border-subtle)]">
      {allViews.map((view) => (
        <button
          key={view.id}
          onClick={() => onViewChange(view.id)}
          className={clsx(
            'px-3 py-1.5 text-[12px] font-medium transition-colors relative',
            activeView === view.id
              ? 'text-[var(--text-primary)]'
              : 'text-[var(--text-tertiary)] hover:text-[var(--text-secondary)]',
          )}
        >
          {view.name}
          {activeView === view.id && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--accent)]" />
          )}
        </button>
      ))}
      {onSaveCurrent && (
        <button
          onClick={onSaveCurrent}
          className="ml-2 px-2 py-1 text-[11px] text-[var(--accent)] hover:underline"
        >
          + Save view
        </button>
      )}
    </div>
  );
}