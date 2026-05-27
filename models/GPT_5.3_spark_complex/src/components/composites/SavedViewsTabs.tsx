import { useMemo } from 'react';
import type { SavedView } from '@/stores/ui';

interface SavedViewsTabsProps {
  views: SavedView[];
  current: string;
  onChange: (view: SavedView) => void;
  onAdd: () => void;
}

export function SavedViewsTabs({ views, current, onChange, onAdd }: SavedViewsTabsProps) {
  return (
    <div className="mb-3 flex flex-wrap items-center gap-2">
      {views.map((view) => (
        <button
          key={view.id}
          onClick={() => onChange(view)}
          className={
            view.id === current
              ? 'rounded border border-[var(--accent)] bg-[var(--accent)] px-2 py-1 text-xs text-[var(--accent-fg)]'
              : 'rounded border border-[var(--border)] px-2 py-1 text-xs'
          }
        >
          {view.name}
        </button>
      ))}
      <button onClick={onAdd} className="text-xs text-[var(--text-secondary)]">+ Save current view</button>
    </div>
  );
}

