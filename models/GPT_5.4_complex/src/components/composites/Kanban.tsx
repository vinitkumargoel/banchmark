import { useState } from "react";
import { Card } from "@/components/ui/Card";

interface Column<T> {
  id: string;
  title: string;
  items: T[];
}

interface KanbanProps<T> {
  columns: Column<T>[];
  renderCard: (item: T) => React.ReactNode;
  getId: (item: T) => string;
  onMove: (itemId: string, columnId: string) => void;
}

export function Kanban<T>({ columns, renderCard, getId, onMove }: KanbanProps<T>) {
  const [draggedId, setDraggedId] = useState<string>();
  return (
    <div className="grid gap-4 xl:grid-cols-5">
      {columns.map((column) => (
        <div
          key={column.id}
          onDragOver={(event: React.DragEvent<HTMLDivElement>) => event.preventDefault()}
          onDrop={() => {
            if (draggedId) onMove(draggedId, column.id);
            setDraggedId(undefined);
          }}
        >
          <Card className="min-h-64">
            <div className="mb-3 flex items-center justify-between">
              <div className="title-section">{column.title}</div>
              <span className="text-xs text-[var(--text-tertiary)]">{column.items.length}</span>
            </div>
            <div className="grid gap-2">
              {column.items.map((item) => (
                <div
                  key={getId(item)}
                  draggable
                  onDragStart={() => setDraggedId(getId(item))}
                  className="cursor-grab active:cursor-grabbing"
                >
                  {renderCard(item)}
                </div>
              ))}
            </div>
          </Card>
        </div>
      ))}
    </div>
  );
}
