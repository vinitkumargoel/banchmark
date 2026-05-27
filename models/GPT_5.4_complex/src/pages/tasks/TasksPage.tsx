import { Kanban } from "@/components/composites/Kanban";
import { FilterBar } from "@/components/composites/FilterBar";
import { DataTable, type DataColumn } from "@/components/composites/DataTable";
import { Avatar } from "@/components/ui/Avatar";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Tabs } from "@/components/ui/Tabs";
import { useUrlState } from "@/hooks/use-url-state";
import { PageHeader } from "@/pages/shared/PageHeader";
import { useEntitiesStore } from "@/stores/entities-store";
import { selectCurrentUser } from "@/stores/entities-selectors";

export default function TasksPage() {
  const tasks = Object.values(useEntitiesStore((state) => state.tasks));
  const people = useEntitiesStore((state) => state.people);
  const currentUser = useEntitiesStore(selectCurrentUser);
  const moveTask = useEntitiesStore((state) => state.moveTask);
  const [urlState, setUrlState] = useUrlState({ search: "", view: "board" });
  const filtered = tasks.filter((item) => item.title.toLowerCase().includes(urlState.search.toLowerCase()));
  const columns = ["todo", "in_progress", "blocked", "in_review", "done"].map((state) => ({ id: state, title: state.replace(/_/g, " "), items: filtered.filter((task) => task.state === state) }));
  const tableColumns: DataColumn<(typeof tasks)[number]>[] = [
    { key: "title", label: "Title", render: (item) => item.title },
    { key: "entity", label: "Entity", render: (item) => item.entity.label },
    { key: "assignee", label: "Assignee", render: (item) => people[item.assigneeId]?.name ?? item.assigneeId },
    { key: "due", label: "Due", render: (item) => item.dueDate.slice(0, 10) },
    { key: "priority", label: "Priority", render: (item) => item.priority },
    { key: "state", label: "State", render: (item) => item.state },
    { key: "id", label: "ID", render: (item) => item.id },
    { key: "kind", label: "Kind", render: (item) => item.entity.kind },
  ];
  return (
    <div className="page-shell grid gap-4">
      <PageHeader title="Tasks" />
      <FilterBar>
        <Input placeholder="Search tasks" value={urlState.search} onChange={(event) => setUrlState({ search: event.target.value })} />
        <Tabs value={urlState.view} onChange={(value) => setUrlState({ view: value })} items={[{ label: "Board", value: "board" }, { label: "Table", value: "table" }]} />
      </FilterBar>
      {urlState.view === "board" ? (
        <Kanban
          columns={columns}
          getId={(item) => item.id}
          renderCard={(item) => <Card className="grid gap-2"><div className="text-sm font-medium">{item.title}</div><div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]"><Avatar name={people[item.assigneeId]?.name ?? "User"} size={20} />{item.entity.label}</div></Card>}
          onMove={(itemId, columnId) => moveTask(itemId, columnId as (typeof tasks)[number]["state"], currentUser?.id ?? "per-0001")}
        />
      ) : (
        <DataTable items={filtered} columns={tableColumns} rowKey={(item) => item.id} />
      )}
    </div>
  );
}
