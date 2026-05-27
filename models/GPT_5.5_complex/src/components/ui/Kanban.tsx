import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Column<S extends string> = { id: S; title: string };
type Props<T, S extends string> = {
  columns: Column<S>[];
  items: T[];
  getId: (item: T) => string;
  getStatus: (item: T) => S;
  render: (item: T) => ReactNode;
  onMove: (id: string, status: S) => void;
};

export function Kanban<T, S extends string>({ columns, items, getId, getStatus, render, onMove }: Props<T, S>) {
  return (
    <div className="grid min-h-96 gap-3 overflow-x-auto md:grid-flow-col md:auto-cols-fr">
      {columns.map((column) => (
        <div key={column.id} onDragOver={(event) => event.preventDefault()} onDrop={(event) => {
          const id = event.dataTransfer.getData("text/plain");
          if (id) onMove(id, column.id);
        }} className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-sm font-semibold">{column.title}</h3>
            <span className="text-xs text-[var(--text-tertiary)]">{items.filter((item) => getStatus(item) === column.id).length}</span>
          </div>
          <div className="grid gap-2">
            {items.filter((item) => getStatus(item) === column.id).map((item) => (
              <motion.div layout key={getId(item)} whileHover={{ scale: 1.01 }} className="rounded-md">
                <div draggable onDragStart={(event) => event.dataTransfer.setData("text/plain", getId(item))} className="cursor-grab rounded-md border border-[var(--border)] bg-[var(--bg-surface-2)] p-3">
                  {render(item)}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
