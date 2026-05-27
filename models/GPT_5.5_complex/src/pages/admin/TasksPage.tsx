import { PersonName } from "../../components/grc/PersonName";
import { useShallow } from "zustand/react/shallow";
import { PriorityBadge, TaskStateBadge } from "../../components/grc/StatusPills";
import { Button, DataTable, FilterBar, Kanban, type Column } from "../../components/ui";
import { useUrlState } from "../../hooks/useUrlState";
import { useEntitiesStore } from "../../stores/entities";
import type { Task, TaskState } from "../../types/domain";

const states: TaskState[] = ["todo", "in_progress", "blocked", "in_review", "done"];

export default function TasksPage() {
  const [url, setUrl] = useUrlState("board");
  const tasks = useEntitiesStore(useShallow((state) => Object.values(state.tasks).filter((task) => !url.filters.priority || task.priority === url.filters.priority)));
  const move = useEntitiesStore((state) => state.moveTask);
  const columns: Column<Task>[] = [
    { id: "title", header: "Task", render: (task) => task.title, sortValue: (task) => task.title },
    { id: "state", header: "State", render: (task) => <TaskStateBadge state={task.state} />, sortValue: (task) => task.state },
    { id: "priority", header: "Priority", render: (task) => <PriorityBadge priority={task.priority} />, sortValue: (task) => task.priority },
    { id: "assignee", header: "Assignee", render: (task) => <PersonName id={task.assigneeId} />, sortValue: (task) => task.assigneeId },
    { id: "due", header: "Due", render: (task) => new Date(task.dueDate).toLocaleDateString(), sortValue: (task) => task.dueDate },
  ];
  return <div className="page"><h1 className="page-title">Tasks</h1><FilterBar search={url.q} onSearch={(q) => setUrl({ q })} filters={[{ key: "priority", label: "Priority", value: url.filters.priority ?? "", options: ["low", "medium", "high", "urgent"].map((value) => ({ value, label: value })) }]} onFilter={(key, value) => setUrl({ filters: { [key]: value } })} /><div className="flex gap-2"><Button size="sm" variant={url.view === "board" ? "primary" : "secondary"} onClick={() => setUrl({ view: "board" })}>Board</Button><Button size="sm" variant={url.view === "table" ? "primary" : "secondary"} onClick={() => setUrl({ view: "table" })}>Table</Button></div>{url.view === "table" ? <DataTable rows={tasks} columns={columns} getId={(task) => task.id} sort={url.sort} onSort={(sort) => setUrl({ sort })} /> : <Kanban columns={states.map((state) => ({ id: state, title: state }))} items={tasks} getId={(task) => task.id} getStatus={(task) => task.state} onMove={(id, state) => move(id, state)} render={(task) => <div className="grid gap-1 text-sm"><strong>{task.title}</strong><code>{task.entityId}</code><PersonName id={task.assigneeId} /><PriorityBadge priority={task.priority} /></div>} />}</div>;
}
