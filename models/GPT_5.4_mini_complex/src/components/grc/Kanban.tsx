import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface KanbanColumn<T> {
  id: string;
  title: string;
  items: T[];
}

export function Kanban<T extends { id: string }>({
  columns,
  renderCard,
  onMove,
}: {
  columns: KanbanColumn<T>[];
  renderCard: (item: T) => ReactNode;
  onMove: (itemId: string, columnId: string) => void;
}): JSX.Element {
  const [dragId, setDragId] = useState<string | null>(null);
  return <div className="grid gap-3 md:grid-cols-5">{columns.map((column) => <div key={column.id} className="rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2" onDragOver={(event) => event.preventDefault()} onDrop={() => { if (dragId) onMove(dragId, column.id); setDragId(null); }}><div className="mb-2 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-secondary)]">{column.title}</div><div className="space-y-2">{column.items.map((item) => <motion.div key={item.id} layout draggable onDragStart={() => setDragId(item.id)} className={cn("rounded-[var(--radius-control)] border border-[var(--border)] bg-[var(--bg-app)] p-3 text-sm")}>{renderCard(item)}</motion.div>)}</div></div>)}</div>;
}
