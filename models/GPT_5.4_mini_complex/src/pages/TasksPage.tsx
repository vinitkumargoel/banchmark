import { useState } from "react";
import { useShallow } from "zustand/react/shallow";
import { Card, Tabs } from "@/components/ui";
import { PageFrame } from "./_shared/PageFrame";
import { useEntitiesStore } from "@/stores/useEntitiesStore";

export function TasksPage(): JSX.Element {
  const tasks = useEntitiesStore(useShallow((state) => Object.values(state.tasks)));
  const [view, setView] = useState("kanban");
  return <PageFrame title="Tasks"><div className="space-y-4"><Tabs tabs={[{ id: "kanban", label: "Kanban" }, { id: "table", label: "Table" }]} activeId={view} onChange={setView} />{view === "kanban" ? <div className="grid gap-3 md:grid-cols-5">{["todo", "in_progress", "blocked", "in_review", "done"].map((status) => <Card key={status} className="p-[var(--card-pad)]"><div className="text-sm font-medium">{status}</div>{tasks.filter((task) => task.status === status).slice(0, 4).map((task) => <div key={task.id} className="mt-2 rounded-[var(--radius-control)] border border-[var(--border-subtle)] p-2 text-xs">{task.title}</div>)}</Card>)}</div> : <div className="space-y-2">{tasks.map((task) => <Card key={task.id} className="flex items-center justify-between p-[var(--card-pad)]"><div><div className="font-medium">{task.title}</div><div className="text-sm text-[var(--text-secondary)]">{task.entityType.toUpperCase()} · {task.entityId}</div></div><div className="text-sm text-[var(--text-secondary)]">{task.status}</div></Card>)}</div>}</div></PageFrame>;
}
