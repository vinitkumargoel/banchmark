// file: src/pages/tasks/TasksPage.tsx
import { List, LayoutGrid } from "lucide-react";
import type { Task } from "../../types";
import { useEntitiesStore } from "../../stores/useEntitiesStore";
import { useUrlState } from "../../hooks/useUrlState";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import { Avatar } from "../../components/ui/Avatar";
import { DataTable, type Column } from "../../components/ui/DataTable";
import { Kanban, type KanbanColumn } from "../../components/ui/Kanban";
import { EmptyState } from "../../components/ui/EmptyState";

const priorityColors: Record<string, "danger" | "warning" | "info" | "default"> = {
  critical: "danger",
  high: "warning",
  medium: "info",
  low: "default",
};

export default function TasksPage() {
  const tasks = useEntitiesStore((s) => s.tasks);
  const people = useEntitiesStore((s) => s.people);
  const { getParam, setParam } = useUrlState({ defaults: { view: "board" } });
  const viewMode = getParam("view") || "board";
  const updateTaskStatus = useEntitiesStore((s) => s.updateTaskStatus);

  const columns: Column<Task>[] = [
    { key: "title", header: "Task", cell: (r) => <span className="text-[13px] font-medium">{r.title}</span> },
    { key: "entity", header: "Entity", cell: (r) => <Badge variant="default" className="text-[10px]">{r.entityType} {r.entityId}</Badge> },
    { key: "priority", header: "Priority", cell: (r) => <Badge variant={priorityColors[r.priority] as "danger" | "warning" | "info" | "default"}>{r.priority}</Badge> },
    { key: "assignee", header: "Assignee", cell: (r) => { const p = people.find((pp) => pp.id === r.assigneeId); return p ? <span className="flex items-center gap-1"><Avatar name={p.name} size="sm"/><span className="text-[12px]">{p.name}</span></span> : null; }},
    { key: "status", header: "Status", cell: (r) => <Badge>{r.status}</Badge> },
    { key: "due", header: "Due", cell: (r) => <span className="text-[12px]">{new Date(r.dueDate).toLocaleDateString()}</span> },
  ];

  const kanbanColumns: KanbanColumn<Task>[] = [
    { id: "todo", title: "To Do", items: tasks.filter((t) => t.status === "todo") },
    { id: "in_progress", title: "In Progress", items: tasks.filter((t) => t.status === "in_progress") },
    { id: "blocked", title: "Blocked", items: tasks.filter((t) => t.status === "blocked") },
    { id: "in_review", title: "In Review", items: tasks.filter((t) => t.status === "in_review") },
    { id: "done", title: "Done", items: tasks.filter((t) => t.status === "done") },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-[24px] font-semibold text-text-primary">Tasks</h1>
        <div className="flex items-center gap-2">
          <Button size="sm" variant={viewMode === "table" ? "secondary" : "ghost"} onClick={() => setParam("view", "table")}><List className="h-4 w-4"/></Button>
          <Button size="sm" variant={viewMode === "board" ? "secondary" : "ghost"} onClick={() => setParam("view", "board")}><LayoutGrid className="h-4 w-4"/></Button>
        </div>
      </div>

      {tasks.length === 0 ? (
        <EmptyState title="No tasks" />
      ) : viewMode === "board" ? (
        <Kanban
          columns={kanbanColumns}
          keyExtractor={(t) => t.id}
          renderCard={(t) => (
            <div className="p-3">
              <div className="text-[12px] font-medium text-text-primary">{t.title}</div>
              <div className="flex items-center gap-1 mt-1">
                <Badge variant={priorityColors[t.priority] as "danger" | "warning" | "info" | "default"} className="text-[10px]">{t.priority}</Badge>
                <span className="text-[10px] text-text-tertiary mono">{t.entityType}</span>
              </div>
              <div className="flex items-center justify-between mt-1">
                <span className="text-[10px] text-text-tertiary">{new Date(t.dueDate).toLocaleDateString()}</span>
                {people.find((p) => p.id === t.assigneeId) && <Avatar name={people.find((p) => p.id === t.assigneeId)!.name} size="sm" />}
              </div>
            </div>
          )}
          onDragEnd={(itemId, _src, targetCol) => updateTaskStatus(itemId, targetCol, "P-00001")}
        />
      ) : (
        <DataTable columns={columns} data={tasks} keyExtractor={(t) => t.id} selectedIds={new Set()} onSelectionChange={() => {}} />
      )}
    </div>
  );
}