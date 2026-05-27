import { ReactNode } from 'react';
import { Reorder } from 'framer-motion';

export interface KanbanColumn<T extends { id: string }> {
  id: string;
  title: string;
  items: T[];
}

interface KanbanProps<T extends { id: string }> {
  columns: KanbanColumn<T>[];
  onReorder: (columnId: string, itemId: string, destinationId: string) => void;
  renderCard: (item: T) => ReactNode;
}

export function Kanban<T extends { id: string }>({ columns, onReorder, renderCard }: KanbanProps<T>) {
  return (
    <div className="grid gap-2 md:grid-cols-5">
      {columns.map((column) => {
        return (
          <div key={column.id} className="rounded border border-[var(--border)] bg-[var(--bg-surface-2)] p-2">
            <div className="mb-2 flex items-center justify-between text-sm font-semibold">
              <span>{column.title}</span>
              <span>{column.items.length}</span>
            </div>
            <Reorder.Group
              axis="y"
              values={column.items}
              onReorder={() => {
                return;
              }}
              className="min-h-32 space-y-2"
            >
              {column.items.map((item) => (
                <Reorder.Item
                  key={item.id}
                  value={item}
                  whileDrag={{ scale: 1.02 }}
                  onDragEnd={() => onReorder(item.id, item.id, column.id)}
                  className="rounded border border-[var(--border)] bg-[var(--bg-surface)] p-2"
                >
                  {renderCard(item)}
                </Reorder.Item>
              ))}
            </Reorder.Group>
          </div>
        );
      })}
    </div>
  );
}
