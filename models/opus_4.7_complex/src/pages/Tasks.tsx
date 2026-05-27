// file: src/pages/Tasks.tsx
import { useMemo } from "react";
import { Link } from "react-router-dom";
import { ListChecks, Columns3, Table2 } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { DataTable, FilterBar, FilterSelect, Select, Tabs, Kanban, Badge, Avatar, EmptyState, type Column, type KanbanColumn } from "@/components/ui";
import { StatusBadge } from "@/components/grc/StatusBadge";
import { PersonInline } from "@/components/grc/PersonInline";
import { useEntitiesStore } from "@/stores/entitiesStore";
import { usePeopleMap } from "@/hooks/usePeopleMap";
import { useUrlState } from "@/hooks/useUrlState";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { taskStateMeta, priorityMeta } from "@/lib/status";
import { entityHref } from "@/lib/links";
import { formatDate, daysUntil } from "@/lib/format";
import { TASK_STATE_ORDER, type TaskState } from "@/types/enums";
import type { Task } from "@/types/tasks";
import type { Priority } from "@/types/core";

const PRIORITIES: Priority[] = ["urgent", "high", "medium", "low"];
const ENTITY_TYPES = ["control", "risk", "vendor", "audit", "evidence"];
const DEFAULTS = { q: "", assignee: "", priority: "", entity: "", due: "all", view: "board" };
const csv = (v: string): string[] => (v ? v.split(",").filter(Boolean) : []);

export default function Tasks() {
  const tasks = useEntitiesStore((s) => s.tasks);
  const people = useEntitiesStore((s) => s.people);
  const moveTask = useEntitiesStore((s) => s.moveTask);
  const peopleMap = usePeopleMap();
  const [state, patch] = useUrlState(DEFAULTS);
  const q = useDebouncedValue(state.q, 150).toLowerCase();
  const asg = csv(state.assignee), pr = csv(state.priority), et = csv(state.entity);

  const filtered = useMemo(
    () => tasks.filter((t) => {
      if (q && !`${t.code} ${t.title} ${t.entityLabel}`.toLowerCase().includes(q)) return false;
      if (asg.length && !asg.includes(t.assigneeId)) return false;
      if (pr.length && !pr.includes(t.priority)) return false;
      if (et.length && !et.includes(t.entityType)) return false;
      if (state.due === "overdue" && daysUntil(t.dueDate) >= 0) return false;
      if (state.due === "7" && (daysUntil(t.dueDate) < 0 || daysUntil(t.dueDate) > 7)) return false;
      if (state.due === "30" && (daysUntil(t.dueDate) < 0 || daysUntil(t.dueDate) > 30)) return false;
      return true;
    }),
    [tasks, q, asg, pr, et, state.due],
  );

  const cols: KanbanColumn[] = TASK_STATE_ORDER.map((s) => ({ id: s, title: taskStateMeta(s).label, tone: taskStateMeta(s).dot }));
  const columns: Column<Task>[] = [
    { key: "title", header: "Task", cell: (t) => <span className="text-[13px] font-medium text-primary">{t.title}</span> },
    { key: "entity", header: "Linked to", hideable: true, cell: (t) => <Link to={entityHref(t.entityType, t.entityId)} className="font-mono text-[11px] text-info hover:underline">{t.entityLabel}</Link> },
    { key: "assignee", header: "Assignee", hideable: true, cell: (t) => <PersonInline person={peopleMap.get(t.assigneeId)} /> },
    { key: "priority", header: "Priority", cell: (t) => <Badge tone={priorityMeta(t.priority).badge}>{priorityMeta(t.priority).label}</Badge> },
    { key: "state", header: "State", cell: (t) => <StatusBadge meta={taskStateMeta(t.state)} /> },
    { key: "due", header: "Due", align: "right", hideable: true, cell: (t) => <span className="tnum whitespace-nowrap text-[13px]">{formatDate(t.dueDate)}</span> },
  ];
  const active = asg.length + pr.length + et.length > 0 || state.q !== "" || state.due !== "all";

  return (
    <div>
      <PageHeader title="Tasks" description={`${tasks.length} tasks across every area of the program`}>
        <div className="pb-3">
          <FilterBar search={state.q} onSearch={(v) => patch({ q: v })} searchPlaceholder="Search tasks…" active={active} onClear={() => patch({ q: "", assignee: "", priority: "", entity: "", due: "all" })}
            right={<Tabs variant="segmented" value={state.view} onChange={(v) => patch({ view: v })} items={[{ value: "board", label: "Board", icon: <Columns3 className="size-3.5" /> }, { value: "table", label: "Table", icon: <Table2 className="size-3.5" /> }]} />}>
            <FilterSelect label="Assignee" options={people.map((p) => ({ value: p.id, label: p.name }))} selected={asg} onChange={(v) => patch({ assignee: v.join(",") })} />
            <FilterSelect label="Priority" options={PRIORITIES.map((p) => ({ value: p, label: priorityMeta(p).label }))} selected={pr} onChange={(v) => patch({ priority: v.join(",") })} />
            <FilterSelect label="Entity" options={ENTITY_TYPES.map((e) => ({ value: e, label: e[0]!.toUpperCase() + e.slice(1) }))} selected={et} onChange={(v) => patch({ entity: v.join(",") })} />
            <Select aria-label="Due range" className="w-36" value={state.due} onChange={(e) => patch({ due: e.target.value })} options={[{ value: "all", label: "Any due date" }, { value: "overdue", label: "Overdue" }, { value: "7", label: "Next 7 days" }, { value: "30", label: "Next 30 days" }]} />
          </FilterBar>
        </div>
      </PageHeader>

      <div className="p-4 sm:p-6">
        {state.view === "table" ? (
          filtered.length === 0 ? <EmptyState icon={ListChecks} title="No tasks match these filters" /> :
          <DataTable ariaLabel="Tasks" rows={filtered} columns={columns} rowId={(t) => t.id} columnMenu />
        ) : (
          <Kanban columns={cols} items={filtered} itemId={(t) => t.id} columnOf={(t) => t.state} onMove={(id, col) => moveTask(id, col as TaskState)}
            renderCard={(t) => (
              <div>
                <p className="text-[13px] font-medium text-primary">{t.title}</p>
                <div className="mt-2 flex items-center justify-between">
                  <Link to={entityHref(t.entityType, t.entityId)} className="font-mono text-[11px] text-info hover:underline" onClick={(e) => e.stopPropagation()}>{t.entityLabel}</Link>
                  <Badge tone={priorityMeta(t.priority).badge}>{priorityMeta(t.priority).label}</Badge>
                </div>
                <div className="mt-2 flex items-center justify-between text-[11px] text-tertiary">
                  <span className="tnum">{formatDate(t.dueDate)}</span>
                  <Avatar name={peopleMap.get(t.assigneeId)?.name ?? "?"} size="xs" decorative />
                </div>
              </div>
            )} />
        )}
      </div>
    </div>
  );
}
