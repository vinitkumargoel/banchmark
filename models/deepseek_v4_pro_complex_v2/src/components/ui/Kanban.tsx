// file: src/components/ui/Kanban.tsx
import { useCallback, type ReactNode, type DragEvent, useState } from "react";
import clsx from "clsx";

export interface KanbanColumn<T> {
  id: string;
  title: string;
  items: T[];
}

interface KanbanProps<T> {
  columns: KanbanColumn<T>[];
  keyExtractor: (item: T) => string;
  renderCard: (item: T) => ReactNode;
  onDragEnd: (itemId: string, sourceColumnId: string, targetColumnId: string) => void;
  className?: string;
}

export function Kanban<T>({
  columns,
  keyExtractor,
  renderCard,
  onDragEnd,
  className,
}: KanbanProps<T>) {
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dragOverCol, setDragOverCol] = useState<string | null>(null);

  const handleDragStart = useCallback(
    (e: DragEvent<HTMLDivElement>, itemId: string, sourceColId: string) => {
      e.dataTransfer.setData("text/plain", JSON.stringify({ itemId, sourceColId }));
      e.dataTransfer.effectAllowed = "move";
      setDraggedId(itemId);
    },
    []
  );

  const handleDragOver = useCallback(
    (e: DragEvent<HTMLDivElement>, colId: string) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";
      setDragOverCol(colId);
    },
    []
  );

  const handleDragLeave = useCallback(() => {
    setDragOverCol(null);
  }, []);

  const handleDrop = useCallback(
    (e: DragEvent<HTMLDivElement>, targetColId: string) => {
      e.preventDefault();
      setDragOverCol(null);
      setDraggedId(null);
      try {
        const data = JSON.parse(e.dataTransfer.getData("text/plain")) as {
          itemId: string;
          sourceColId: string;
        };
        if (data.sourceColId !== targetColId) {
          onDragEnd(data.itemId, data.sourceColId, targetColId);
        }
      } catch {
        // ignore parse error
      }
    },
    [onDragEnd]
  );

  const handleDragEnd = useCallback(() => {
    setDraggedId(null);
    setDragOverCol(null);
  }, []);

  return (
    <div className={clsx("flex gap-3 overflow-x-auto pb-4", className)}>
      {columns.map((col) => (
        <div
          key={col.id}
          className={clsx(
            "flex-shrink-0 w-[280px] rounded-[var(--radius-card)] border transition-colors",
            dragOverCol === col.id
              ? "border-[var(--focus-ring)] bg-[var(--info-bg)]"
              : "border-border-subtle bg-bg-surface-2"
          )}
          onDragOver={(e) => handleDragOver(e, col.id)}
          onDragLeave={handleDragLeave}
          onDrop={(e) => handleDrop(e, col.id)}
        >
          <div className="flex items-center justify-between px-3 py-2.5 border-b border-border-subtle">
            <span className="text-[12px] font-semibold text-text-primary uppercase tracking-[0.04em]">
              {col.title}
            </span>
            <span className="text-[11px] text-text-tertiary tabular-nums">
              {col.items.length}
            </span>
          </div>
          <div className="p-2 space-y-2 min-h-[60px]">
            {col.items.map((item) => {
              const id = keyExtractor(item);
              return (
                <div
                  key={id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, id, col.id)}
                  onDragEnd={handleDragEnd}
                  className={clsx(
                    "rounded-[var(--radius-card)] border border-border-subtle bg-bg-surface cursor-grab active:cursor-grabbing",
                    draggedId === id && "opacity-50"
                  )}
                >
                  {renderCard(item)}
                </div>
              );
            })}
            {col.items.length === 0 && (
              <div className="text-center py-6 text-[12px] text-text-tertiary">
                No items
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
