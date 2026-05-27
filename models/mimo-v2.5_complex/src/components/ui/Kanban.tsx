import { useState } from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

interface KanbanColumn<T> {
  id: string;
  label: string;
  items: T[];
}

interface KanbanProps<T> {
  columns: KanbanColumn<T>[];
  renderItem: (item: T) => React.ReactNode;
  onDragEnd: (itemId: string, fromColumn: string, toColumn: string) => void;
  keyExtractor: (item: T) => string;
}

export function Kanban<T>({
  columns,
  renderItem,
  onDragEnd,
  keyExtractor,
}: KanbanProps<T>) {
  const [draggedItem, setDraggedItem] = useState<{ id: string; column: string } | null>(null);

  const handleDragStart = (itemId: string, columnId: string) => {
    setDraggedItem({ id: itemId, column: columnId });
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (columnId: string) => {
    if (draggedItem && draggedItem.column !== columnId) {
      onDragEnd(draggedItem.id, draggedItem.column, columnId);
    }
    setDraggedItem(null);
  };

  return (
    <div className="flex gap-3 overflow-x-auto pb-4">
      {columns.map((col) => (
        <div
          key={col.id}
          className="flex-shrink-0 w-72"
          onDragOver={handleDragOver}
          onDrop={() => handleDrop(col.id)}
        >
          <div className="flex items-center justify-between mb-2 px-1">
            <h3 className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-tertiary)]">
              {col.label}
            </h3>
            <span className="text-[11px] text-[var(--text-tertiary)] tabular-nums">
              {col.items.length}
            </span>
          </div>
          <div className="space-y-2 min-h-[100px] rounded-lg bg-[var(--bg-surface-2)] p-2">
            {col.items.map((item) => {
              const key = keyExtractor(item);
              const isDragging = draggedItem?.id === key;
              return (
                <motion.div
                  key={key}
                  layout
                  draggable
                  onDragStart={() => handleDragStart(key, col.id)}
                  className={clsx(
                    'rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3',
                    'cursor-grab active:cursor-grabbing',
                    isDragging && 'opacity-50',
                  )}
                  style={isDragging ? { scale: 1.02 } : {}}
                >
                  {renderItem(item)}
                </motion.div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
