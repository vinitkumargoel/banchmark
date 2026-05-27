// file: src/pages/Trainings.tsx
import { PageHeader } from "@/components/layout/PageHeader";
import { DataTable, Drawer, Progress, Avatar, type Column } from "@/components/ui";
import { StatusBadge } from "@/components/grc/StatusBadge";
import { useEntitiesStore } from "@/stores/entitiesStore";
import { usePeopleMap } from "@/hooks/usePeopleMap";
import { useEntityDrawer } from "@/hooks/useEntityDrawer";
import { trainingStatusMeta } from "@/lib/status";
import { formatDate, pct } from "@/lib/format";
import type { Training } from "@/types/trainings";

const completion = (t: Training): number => pct(t.assignments.filter((a) => a.status === "completed").length, t.assignments.length);

export default function Trainings() {
  const trainings = useEntitiesStore((s) => s.trainings);
  const peopleMap = usePeopleMap();
  const drawer = useEntityDrawer();
  const selected = drawer.drawer?.type === "training" ? trainings.find((t) => t.id === drawer.drawer!.id) : undefined;

  const columns: Column<Training>[] = [
    { key: "name", header: "Training", cell: (t) => <span className="text-[13px] font-medium text-primary">{t.name}</span> },
    { key: "category", header: "Category", hideable: true, cell: (t) => <span className="text-[13px] text-secondary">{t.category}</span> },
    { key: "completion", header: "Completion", cell: (t) => (
      <span className="flex items-center gap-2"><span className="w-28"><Progress value={completion(t)} tone={completion(t) >= 80 ? "success" : "info"} aria-label="completion" /></span><span className="tnum text-[12px] text-tertiary">{completion(t)}%</span></span>
    ) },
    { key: "due", header: "Due", align: "right", hideable: true, cell: (t) => <span className="tnum whitespace-nowrap text-[13px]">{formatDate(t.dueDate)}</span> },
    { key: "owner", header: "Owner", hideable: true, cell: (t) => <span className="inline-flex items-center gap-1.5 text-[13px] text-secondary"><Avatar name={peopleMap.get(t.ownerId)?.name ?? "?"} size="xs" decorative />{peopleMap.get(t.ownerId)?.name}</span> },
  ];

  return (
    <div>
      <PageHeader title="Trainings" description={`${trainings.length} training programs assigned across the org`} />
      <div className="p-4 sm:p-6">
        <DataTable ariaLabel="Trainings" rows={trainings} columns={columns} rowId={(t) => t.id} onRowClick={(t) => drawer.open("training", t.id)} columnMenu />
      </div>

      <Drawer open={selected != null} onClose={drawer.close} width={520} title={selected?.name}
        headerAccessory={selected && <span className="tnum text-[12px] text-tertiary">{completion(selected)}% complete</span>}>
        {selected && (
          <div className="p-4">
            <p className="mb-3 text-[13px] text-secondary">{selected.description}</p>
            <p className="overline mb-2 text-tertiary">Per-person completion</p>
            <div className="space-y-1.5">
              {selected.assignments.map((a) => (
                <div key={a.personId} className="flex items-center gap-2 rounded-control border border-subtle p-2">
                  <Avatar name={peopleMap.get(a.personId)?.name ?? "?"} size="xs" decorative />
                  <span className="min-w-0 flex-1 truncate text-[13px] text-primary">{peopleMap.get(a.personId)?.name}</span>
                  {a.completedAt && <span className="tnum text-[11px] text-tertiary">{formatDate(a.completedAt)}</span>}
                  <StatusBadge meta={trainingStatusMeta(a.status)} />
                </div>
              ))}
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
