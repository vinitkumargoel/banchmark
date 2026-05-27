import { Reorder } from "framer-motion";
import type { ReactNode } from "react";

export interface KanbanColumn<T> {
  id: string;
  title: string;
  items: T[];
}

interface KanbanProps<T extends { id: string }> {
  columns: KanbanColumn<T>[];
  renderCard: (item: T) => ReactNode;
  onMove: (itemId: string, toColumnId: string) => void;
}

export function Kanban<T extends { id: string }>({ columns, renderCard, onMove }: KanbanProps<T>) {
  return (
    <div className="grid gap-3 md:grid-cols-5">
      {columns.map((column) => (
        <div
          key={column.id}
          onDragOver={(event) => event.preventDefault()}
          onDrop={(event) => {
            const cardId = event.dataTransfer.getData("text/plain");
            if (cardId) {
              onMove(cardId, column.id);
            }
          }}
          className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2"
        >
          <div className="mb-2 text-sm font-semibold">
            {column.title} <span className="text-[var(--text-tertiary)]">{column.items.length}</span>
          </div>
          <Reorder.Group values={column.items} onReorder={() => undefined} className="space-y-2" axis="y">
            {column.items.map((item) => (
              <Reorder.Item
                key={item.id}
                value={item}
                whileDrag={{ scale: 1.02 }}
                dragListener={false}
                className="cursor-grab"
              >
                <div
                  draggable
                  onDragStart={(event) => event.dataTransfer.setData("text/plain", item.id)}
                  className="rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface-2)] p-2 text-sm"
                >
                  {renderCard(item)}
                </div>
              </Reorder.Item>
            ))}
          </Reorder.Group>
        </div>
      ))}
    </div>
  );
}
