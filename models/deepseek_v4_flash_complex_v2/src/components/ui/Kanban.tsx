/* file: src/components/ui/Kanban.tsx */

import { type ReactNode, useState } from 'react';
import clsx from 'clsx';

interface KanbanColumn<T> {
  id: string;
  title: string;
  items: T[];
  color?: string;
}

interface KanbanProps<T> {
  columns: KanbanColumn<T>[];
  renderCard: (item: T) => ReactNode;
  onMoveItem: (itemId: string, fromColumn: string, toColumn: string) => void;
  getItemId: (item: T) => string;
}

export function Kanban<T>({ columns, renderCard, onMoveItem, getItemId }: KanbanProps<T>) {
  const [dragItem, setDragItem] = useState<{ id: string; from: string } | null>(null);
  const [dragOver, setDragOver] = useState<string | null>(null);

  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {columns.map((col) => {
        const isOver = dragOver === col.id;
        return (
          <div
            key={col.id}
            className={clsx(
              'flex-1 min-w-[220px] max-w-[300px] bg-[var(--bg-surface-2)] radius-card p-2',
              isOver && 'ring-2 ring-[var(--focus-ring)]',
            )}
            onDragOver={(e) => { e.preventDefault(); setDragOver(col.id); }}
            onDragLeave={() => setDragOver(null)}
            onDrop={() => {
              if (dragItem && dragItem.from !== col.id) {
                onMoveItem(dragItem.id, dragItem.from, col.id);
              }
              setDragItem(null);
              setDragOver(null);
            }}
          >
            <div className="flex items-center gap-2 px-2 py-1.5 mb-2">
              <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
                {col.title}
              </span>
              <span className="text-[11px] text-[var(--text-tertiary)] tabular-nums">{col.items.length}</span>
            </div>
            <div className="space-y-2">
              {col.items.map((item) => {
                const id = getItemId(item);
                return (
                  <div
                    key={id}
                    draggable
                    onDragStart={() => setDragItem({ id, from: col.id })}
                    className={clsx(
                      'bg-[var(--bg-surface)] border border-[var(--border-subtle)] radius-card p-3 cursor-grab active:cursor-grabbing transition-shadow',
                      dragItem?.id === id && 'opacity-50',
                    )}
                  >
                    {renderCard(item)}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}