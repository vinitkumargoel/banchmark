import { type ReactNode, useState, useCallback } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";

interface KanbanColumn<T> {
  id: string;
  title: string;
  items: T[];
  color?: string;
}

interface KanbanProps<T> {
  columns: KanbanColumn<T>[];
  getItemId: (item: T) => string;
  renderItem: (item: T) => ReactNode;
  onMove?: (itemId: string, fromColumn: string, toColumn: string) => void;
  className?: string;
}

export function Kanban<T>({
  columns,
  getItemId,
  renderItem,
  onMove,
  className,
}: KanbanProps<T>) {
  const [draggedItem, setDraggedItem] = useState<string | null>(null);
  const [dragOverColumn, setDragOverColumn] = useState<string | null>(null);

  const handleDragStart = useCallback((itemId: string) => {
    setDraggedItem(itemId);
  }, []);

  const handleDragOver = useCallback(
    (e: React.DragEvent, columnId: string) => {
      e.preventDefault();
      setDragOverColumn(columnId);
    },
    []
  );

  const handleDrop = useCallback(
    (columnId: string) => {
      if (draggedItem && onMove) {
        const fromColumn = columns.find((col) =>
          col.items.some((item) => getItemId(item) === draggedItem)
        )?.id;
        if (fromColumn && fromColumn !== columnId) {
          onMove(draggedItem, fromColumn, columnId);
        }
      }
      setDraggedItem(null);
      setDragOverColumn(null);
    },
    [draggedItem, columns, getItemId, onMove]
  );

  const handleDragEnd = useCallback(() => {
    setDraggedItem(null);
    setDragOverColumn(null);
  }, []);

  return (
    <div className={clsx("flex gap-4 overflow-x-auto pb-4", className)}>
      {columns.map((column) => (
        <div
          key={column.id}
          className={clsx(
            "flex flex-col min-w-[280px] w-[280px] rounded-[var(--radius-card)]",
            "bg-[var(--bg-surface-2)] border border-[var(--border-subtle)]",
            dragOverColumn === column.id && "ring-2 ring-[var(--focus-ring)] ring-offset-2"
          )}
          onDragOver={(e) => handleDragOver(e, column.id)}
          onDrop={() => handleDrop(column.id)}
        >
          <div className="flex items-center gap-2 px-3 py-2 border-b border-[var(--border-subtle)]">
            {column.color && (
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: column.color }}
              />
            )}
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">
              {column.title}
            </h3>
            <span className="text-xs text-[var(--text-tertiary)]">
              {column.items.length}
            </span>
          </div>
          <div className="flex-1 p-2 space-y-2 overflow-y-auto max-h-[calc(100vh-300px)]">
            {column.items.map((item) => {
              const itemId = getItemId(item);
              return (
                <motion.div
                  key={itemId}
                  layout
                  draggable
                  onDragStart={() => handleDragStart(itemId)}
                  onDragEnd={handleDragEnd}
                  className={clsx(
                    "cursor-grab active:cursor-grabbing",
                    draggedItem === itemId && "opacity-50"
                  )}
                  whileDrag={{ scale: 1.02 }}
                >
                  {renderItem(item)}
                </motion.div>
              );
            })}
            {column.items.length === 0 && (
              <div className="py-8 text-center text-xs text-[var(--text-tertiary)]">
                No items
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
