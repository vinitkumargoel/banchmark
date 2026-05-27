import { useMemo } from "react";
import { LayoutGrid, Table, CheckSquare } from "lucide-react";
import { format } from "date-fns";
import { clsx } from "clsx";
import { useEntitiesStore } from "../../stores/entitiesStore";
import { DataTable } from "../../components/ui/DataTable";
import type { Column, SortState } from "../../components/ui/DataTable";
import { FilterBar } from "../../components/ui/FilterBar";
import { Badge } from "../../components/ui/Badge";
import { IconButton } from "../../components/ui/IconButton";
import { Select } from "../../components/ui/Select";
import { EmptyState } from "../../components/ui/EmptyState";
import { Pagination } from "../../components/ui/Pagination";
import { PEOPLE } from "../../data/people";
import { useUrlState } from "../../hooks/useUrlState";
import type { Task, TaskState, TaskPriority } from "../../types";

const PAGE_SIZE = 20;

const STATE_VARIANT: Record<TaskState, "default" | "info" | "warning" | "success" | "danger"> = {
  todo: "default", in_progress: "info", blocked: "danger", in_review: "warning", done: "success",
};
const STATE_LABELS: Record<TaskState, string> = {
  todo: "To Do", in_progress: "In Progress", blocked: "Blocked", in_review: "In Review", done: "Done",
};
const PRIORITY_VARIANT: Record<TaskPriority, "danger" | "warning" | "info" | "default"> = {
  critical: "danger", high: "warning", medium: "info", low: "default",
};

const KANBAN_COLS: Array<{ id: TaskState; label: string }> = [
  { id: "todo", label: "To Do" },
  { id: "in_progress", label: "In Progress" },
  { id: "blocked", label: "Blocked" },
  { id: "in_review", label: "In Review" },
  { id: "done", label: "Done" },
];

const STATE_OPTIONS = [
  { value: "", label: "All states" },
  ...KANBAN_COLS.map((c) => ({ value: c.id, label: c.label })),
];
const PRIORITY_OPTIONS = [
  { value: "", label: "All priorities" },
  { value: "critical", label: "Critical" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
];

export default function TasksPage() {
  const { tasks, updateTaskState } = useEntitiesStore();
  const [urlState, setUrlState] = useUrlState({
    search: "", state: "", priority: "", view: "table", sort: "dueDate", dir: "asc", page: "1",
  });

  const sort: SortState = { column: urlState.sort ?? "dueDate", direction: (urlState.dir as "asc" | "desc") ?? "asc" };

  const filtered = useMemo(() => {
    let result = [...tasks];
    const q = (urlState.search ?? "").toLowerCase();
    if (q) result = result.filter((t) => t.title.toLowerCase().includes(q) || t.id.toLowerCase().includes(q));
    if (urlState.state) result = result.filter((t) => t.state === urlState.state);
    if (urlState.priority) result = result.filter((t) => t.priority === urlState.priority);
    result.sort((a, b) => {
      let aVal = a.dueDate ?? "";
      let bVal = b.dueDate ?? "";
      if (sort.column === "title") { aVal = a.title; bVal = b.title; }
      if (sort.column === "priority") { aVal = a.priority; bVal = b.priority; }
      if (sort.column === "state") { aVal = a.state; bVal = b.state; }
      const cmp = aVal.localeCompare(bVal);
      return sort.direction === "asc" ? cmp : -cmp;
    });
    return result;
  }, [tasks, urlState, sort.column, sort.direction]);

  const page = parseInt(urlState.page ?? "1") || 1;
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const columns: Column<Task>[] = [
    { id: "id", header: "ID", width: "90px", cell: (r) => <span className="font-mono text-xs text-[var(--text-tertiary)]">{r.id}</span> },
    {
      id: "title", header: "Task", sortable: true,
      cell: (r) => <span className="text-sm font-medium text-[var(--text-primary)] max-w-[280px] truncate block">{r.title}</span>,
    },
    {
      id: "priority", header: "Priority", sortable: true,
      cell: (r) => <Badge variant={PRIORITY_VARIANT[r.priority]}>{r.priority}</Badge>,
    },
    {
      id: "state", header: "State", sortable: true,
      cell: (r) => <Badge variant={STATE_VARIANT[r.state]}>{STATE_LABELS[r.state]}</Badge>,
    },
    {
      id: "assignee", header: "Assignee",
      cell: (r) => {
        const p = PEOPLE.find((x) => x.id === r.assigneeId);
        return <span className="text-sm text-[var(--text-secondary)]">{p?.name ?? "—"}</span>;
      },
    },
    {
      id: "entity", header: "Linked To",
      cell: (r) => <span className="text-xs text-[var(--text-tertiary)]">{r.entityType} · {r.entityId}</span>,
    },
    {
      id: "dueDate", header: "Due Date", sortable: true,
      cell: (r) => (
        <span className={clsx("text-sm",
          !r.dueDate ? "text-[var(--text-tertiary)]" :
          new Date(r.dueDate) < new Date() && r.state !== "done" ? "text-[var(--danger-fg)]" :
          "text-[var(--text-secondary)]"
        )}>
          {r.dueDate ? format(new Date(r.dueDate), "MMM d, yyyy") : "—"}
        </span>
      ),
    },
  ];

  return (
    <div className="flex flex-col h-full">
      <div className="px-6 py-4 border-b border-[var(--border-subtle)]">
        <h1 className="text-lg font-semibold text-[var(--text-primary)]">Tasks</h1>
        <p className="text-sm text-[var(--text-tertiary)]">{filtered.length} tasks</p>
      </div>

      <div className="px-6 py-3 border-b border-[var(--border-subtle)]">
        <FilterBar
          search={urlState.search ?? ""}
          onSearchChange={(v) => setUrlState({ search: v, page: "1" })}
          placeholder="Search tasks..."
          filters={
            <div className="flex items-center gap-2">
              <Select options={STATE_OPTIONS} value={urlState.state ?? ""} onChange={(e) => setUrlState({ state: e.target.value, page: "1" })} />
              <Select options={PRIORITY_OPTIONS} value={urlState.priority ?? ""} onChange={(e) => setUrlState({ priority: e.target.value, page: "1" })} />
            </div>
          }
          viewToggle={
            <div className="flex items-center gap-1 border border-[var(--border)] rounded-[6px] p-0.5">
              <IconButton aria-label="Table view" size="sm" active={urlState.view === "table"} onClick={() => setUrlState({ view: "table" })}>
                <Table size={14} />
              </IconButton>
              <IconButton aria-label="Kanban view" size="sm" active={urlState.view === "kanban"} onClick={() => setUrlState({ view: "kanban" })}>
                <LayoutGrid size={14} />
              </IconButton>
            </div>
          }
        />
      </div>

      {urlState.view === "kanban" ? (
        <div className="flex-1 overflow-auto p-6">
          <div className="flex gap-3 h-full min-w-[900px]">
            {KANBAN_COLS.map((col) => {
              const colTasks = filtered.filter((t) => t.state === col.id);
              return (
                <div key={col.id} className="flex flex-col w-60 shrink-0 rounded-[6px] bg-[var(--bg-surface-2)] p-3">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wide">{col.label}</span>
                    <span className="text-xs text-[var(--text-tertiary)]">{colTasks.length}</span>
                  </div>
                  <div className="flex-1 overflow-y-auto space-y-2 pr-1">
                    {colTasks.map((task) => {
                      const assignee = PEOPLE.find((p) => p.id === task.assigneeId);
                      const overdue = task.dueDate && new Date(task.dueDate) < new Date() && task.state !== "done";
                      return (
                        <div key={task.id} className="rounded-[6px] border border-[var(--border)] bg-[var(--bg-app)] p-3">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <p className="text-xs font-medium text-[var(--text-primary)] leading-snug">{task.title}</p>
                            <Badge variant={PRIORITY_VARIANT[task.priority]} className="shrink-0">{task.priority}</Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] text-[var(--text-tertiary)]">{assignee?.name ?? "—"}</span>
                            {task.dueDate && (
                              <span className={clsx("text-[10px]", overdue ? "text-[var(--danger-fg)] font-medium" : "text-[var(--text-tertiary)]")}>
                                {format(new Date(task.dueDate), "MMM d")}
                              </span>
                            )}
                          </div>
                          {col.id !== "done" && (
                            <button
                              onClick={() => {
                                const next: Record<TaskState, TaskState> = { todo: "in_progress", in_progress: "in_review", blocked: "in_progress", in_review: "done", done: "done" };
                                updateTaskState(task.id, next[task.state]);
                              }}
                              className="mt-2 w-full text-[10px] py-0.5 rounded bg-[var(--bg-surface-2)] text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] transition-colors"
                            >
                              Move forward →
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <>
          <div className="flex-1 overflow-auto">
            <DataTable
              columns={columns}
              rows={paged}
              sort={sort}
              onSort={(col, dir) => setUrlState({ sort: col, dir, page: "1" })}
              emptyState={<EmptyState icon={CheckSquare} headline="No tasks found" />}
            />
          </div>
          <div className="px-6 py-3 border-t border-[var(--border-subtle)]">
            <Pagination page={page} pageSize={PAGE_SIZE} total={filtered.length} onChange={(p) => setUrlState({ page: String(p) })} />
          </div>
        </>
      )}
    </div>
  );
}
