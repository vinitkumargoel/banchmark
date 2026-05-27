import { useMemo } from "react";
import { format } from "date-fns";
import { DataTable, FilterBar, Kanban, Select, Tabs } from "../../components/ui";
import { useUrlState } from "../../hooks";
import { useEntitiesStore } from "../../stores";

const states = [
  { id: "todo", label: "To do" },
  { id: "in_progress", label: "In progress" },
  { id: "blocked", label: "Blocked" },
  { id: "in_review", label: "In review" },
  { id: "done", label: "Done" }
];

export function TasksPage() {
  const [url, setUrl] = useUrlState({ assignee: "", priority: "", type: "", view: "kanban" });
  const tasksMap = useEntitiesStore((state) => state.tasks);
  const people = useEntitiesStore((state) => state.people);
  const tasks = useMemo(() => Object.values(tasksMap), [tasksMap]);
  const moveTask = useEntitiesStore((state) => state.moveTask);
  const filtered = useMemo(
    () =>
      tasks.filter((task) => {
        const assigneeMatch = !url.assignee || task.assigneeId === url.assignee;
        const priorityMatch = !url.priority || task.priority === url.priority;
        const typeMatch = !url.type || task.entityType === url.type;
        return assigneeMatch && priorityMatch && typeMatch;
      }),
    [tasks, url.assignee, url.priority, url.type]
  );
  const columns = [
    { key: "title", label: "Title", render: (row: (typeof filtered)[number]) => row.title },
    { key: "entity", label: "Entity", render: (row: (typeof filtered)[number]) => row.entityId },
    { key: "assignee", label: "Assignee", render: (row: (typeof filtered)[number]) => people[row.assigneeId]?.name ?? "Unknown" },
    { key: "due", label: "Due date", render: (row: (typeof filtered)[number]) => format(new Date(row.dueAt), "yyyy-MM-dd") },
    { key: "priority", label: "Priority", render: (row: (typeof filtered)[number]) => row.priority },
    { key: "state", label: "State", render: (row: (typeof filtered)[number]) => row.state }
  ];
  const lanes = states.map((state) => ({ id: state.id, title: state.label, items: filtered.filter((task) => task.state === state.id) }));
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-semibold">Tasks</h1>
      <FilterBar
        search=""
        onSearch={() => undefined}
        filters={
          <>
            <Select value={String(url.assignee)} onChange={(event) => setUrl({ assignee: event.target.value })}>
              <option value="">All assignees</option>
              {Object.values(people).map((person) => (
                <option key={person.id} value={person.id}>
                  {person.name}
                </option>
              ))}
            </Select>
            <Select value={String(url.priority)} onChange={(event) => setUrl({ priority: event.target.value })}>
              <option value="">All priorities</option>
              {["p0", "p1", "p2", "p3"].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </Select>
            <Select value={String(url.type)} onChange={(event) => setUrl({ type: event.target.value })}>
              <option value="">All entity types</option>
              {["control", "risk", "vendor", "audit", "evidence", "policy"].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </Select>
          </>
        }
        actions={<Tabs value={String(url.view)} onChange={(view) => setUrl({ view })} tabs={[{ key: "kanban", label: "Kanban" }, { key: "table", label: "Table" }]} />}
      />
      {String(url.view) === "kanban" ? (
        <Kanban
          columns={lanes}
          onMove={(id, state) => moveTask(id, state as (typeof filtered)[number]["state"], "PER-001")}
          renderCard={(item) => (
            <div>
              <div>{item.title}</div>
              <div className="text-xs text-[var(--text-secondary)]">{item.entityId} · {item.priority}</div>
            </div>
          )}
        />
      ) : (
        <DataTable rows={filtered} columns={columns} selected={[]} onSelectedChange={() => undefined} />
      )}
    </div>
  );
}
