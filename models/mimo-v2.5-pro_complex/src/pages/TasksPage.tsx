import { useMemo, useState } from "react";
import { ListChecks, List, LayoutGrid } from "lucide-react";
import { useEntitiesStore, useTasks, usePeople } from "../stores/entities-store";
import { Kanban } from "../components/ui/Kanban";
import { Badge } from "../components/ui/Badge";
import { Avatar } from "../components/ui/Avatar";
import { DataTable, type Column } from "../components/ui/DataTable";
import { EmptyState } from "../components/ui/EmptyState";
import type { Task, TaskState, TaskPriority } from "../types";
import { format } from "date-fns";

const stateLabels: Record<TaskState, string> = { todo: "To Do", in_progress: "In Progress", blocked: "Blocked", in_review: "In Review", done: "Done" };
const stateColors: Record<TaskState, string> = { todo: "var(--text-tertiary)", in_progress: "var(--info-fg)", blocked: "var(--danger-fg)", in_review: "var(--warning-fg)", done: "var(--success-fg)" };
const priorityColors: Record<TaskPriority, "default" | "info" | "warning" | "danger"> = { low: "default", medium: "info", high: "warning", critical: "danger" };

export default function TasksPage() {
  const tasksRecord = useTasks();
  const peopleRecord = usePeople();
  const { updateTaskState } = useEntitiesStore();
  const [viewMode, setViewMode] = useState<"board" | "table">("board");

  const tasks = useMemo(() => Object.values(tasksRecord), [tasksRecord]);
  const people = useMemo(() => Object.values(peopleRecord), [peopleRecord]);

  const personMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const p of people) map[p.id] = p.name;
    return map;
  }, [people]);

  const kanbanColumns = (["todo", "in_progress", "blocked", "in_review", "done"] as TaskState[]).map((state) => ({
    id: state, title: stateLabels[state], items: tasks.filter((t) => t.state === state), color: stateColors[state],
  }));

  const columns: Column<Task>[] = [
    { id: "title", header: "Title", accessor: (row) => <span className="font-medium text-[var(--text-primary)] truncate">{row.title}</span> },
    { id: "entity", header: "Entity", accessor: (row) => <span className="font-mono text-xs text-[var(--text-secondary)]">{row.entityId}</span>, width: "120px" },
    { id: "assignee", header: "Assignee", accessor: (row) => <div className="flex items-center gap-2"><Avatar name={personMap[row.assigneeId] ?? "Unknown"} size="sm" /><span className="text-xs text-[var(--text-secondary)]">{personMap[row.assigneeId] ?? "Unknown"}</span></div>, width: "140px" },
    { id: "priority", header: "Priority", accessor: (row) => <Badge variant={priorityColors[row.priority]}>{row.priority}</Badge>, width: "80px" },
    { id: "state", header: "State", accessor: (row) => <Badge variant="outline"><span className="w-2 h-2 rounded-full" style={{ backgroundColor: stateColors[row.state] }} />{stateLabels[row.state]}</Badge>, width: "120px" },
    { id: "dueDate", header: "Due Date", accessor: (row) => <span className="text-xs text-[var(--text-secondary)] tabular-nums">{format(new Date(row.dueDate), "MMM d, yyyy")}</span>, width: "120px" },
  ];

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-[var(--text-primary)]">Tasks</h1>
        <div className="flex items-center gap-1">
          <button onClick={() => setViewMode("table")} className={`p-1.5 rounded ${viewMode === "table" ? "bg-[var(--bg-surface-2)]" : "text-[var(--text-tertiary)]"}`}><List className="w-4 h-4" /></button>
          <button onClick={() => setViewMode("board")} className={`p-1.5 rounded ${viewMode === "board" ? "bg-[var(--bg-surface-2)]" : "text-[var(--text-tertiary)]"}`}><LayoutGrid className="w-4 h-4" /></button>
        </div>
      </div>
      {viewMode === "board" ? (
        <Kanban columns={kanbanColumns} getItemId={(item) => item.id} renderItem={(item) => (
          <div className="p-3 rounded-[var(--radius-card)] bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border)] transition-colors">
            <p className="text-sm font-medium text-[var(--text-primary)] mb-1">{item.title}</p>
            <div className="flex items-center justify-between"><span className="font-mono text-[10px] text-[var(--text-tertiary)]">{item.entityId}</span><Avatar name={personMap[item.assigneeId] ?? "Unknown"} size="sm" /></div>
            <div className="flex items-center gap-2 mt-2"><Badge variant={priorityColors[item.priority]} className="text-[10px]">{item.priority}</Badge><span className="text-[10px] text-[var(--text-tertiary)] tabular-nums">{format(new Date(item.dueDate), "MMM d")}</span></div>
          </div>
        )} onMove={(itemId, _from, to) => updateTaskState(itemId, to as TaskState)} />
      ) : (
        <DataTable columns={columns} data={tasks} getRowId={(row) => row.id} emptyState={<EmptyState icon={ListChecks} title="No tasks found" description="Tasks will appear here once created." />} />
      )}
    </div>
  );
}
