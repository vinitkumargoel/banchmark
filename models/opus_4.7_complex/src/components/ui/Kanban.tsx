// file: src/components/ui/Kanban.tsx
import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { StatusDot, type DotTone } from "./StatusDot";
import { cn } from "@/lib/cn";

export interface KanbanColumn {
  id: string;
  title: string;
  tone?: DotTone;
}

interface KanbanProps<T> {
  columns: KanbanColumn[];
  items: T[];
  itemId: (item: T) => string;
  columnOf: (item: T) => string;
  onMove: (itemId: string, toColumn: string) => void;
  renderCard: (item: T) => ReactNode;
}

export function Kanban<T>({ columns, items, itemId, columnOf, onMove, renderCard }: KanbanProps<T>) {
  const [over, setOver] = useState<string | null>(null);
  const [dragging, setDragging] = useState<string | null>(null);

  return (
    <div className="flex gap-3 overflow-x-auto pb-2">
      {columns.map((col) => {
        const colItems = items.filter((i) => columnOf(i) === col.id);
        return (
          <div
            key={col.id}
            onDragOver={(e) => { e.preventDefault(); setOver(col.id); }}
            onDragLeave={() => setOver((o) => (o === col.id ? null : o))}
            onDrop={(e) => {
              e.preventDefault();
              const id = e.dataTransfer.getData("text/plain");
              if (id) onMove(id, col.id);
              setOver(null);
              setDragging(null);
            }}
            className={cn(
              "flex w-72 shrink-0 flex-col rounded-card border bg-surface-2/40 transition-colors",
              over === col.id ? "border-strong bg-surface-2" : "border-subtle",
            )}
          >
            <div className="flex items-center justify-between gap-2 px-3 py-2.5">
              <span className="flex items-center gap-2 text-[13px] font-semibold text-primary">
                <StatusDot tone={col.tone ?? "neutral"} />
                {col.title}
              </span>
              <span className="tnum rounded-chip bg-surface px-1.5 text-[11px] text-tertiary">{colItems.length}</span>
            </div>
            <div className="flex min-h-[120px] flex-1 flex-col gap-2 p-2">
              {colItems.map((item) => {
                const id = itemId(item);
                return (
                  <motion.div
                    layout
                    key={id}
                    draggable
                    onDragStart={(e) => {
                      (e as unknown as DragEvent).dataTransfer?.setData("text/plain", id);
                      setDragging(id);
                    }}
                    onDragEnd={() => setDragging(null)}
                    className={cn(
                      "cursor-grab rounded-control border border-subtle bg-surface p-2.5 active:cursor-grabbing",
                      dragging === id && "scale-[1.02] opacity-70",
                    )}
                  >
                    {renderCard(item)}
                  </motion.div>
                );
              })}
              {colItems.length === 0 && (
                <p className="rounded-control border border-dashed border-subtle px-2 py-6 text-center text-[12px] text-tertiary">Drop here</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
