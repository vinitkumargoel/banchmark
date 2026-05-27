import { useState } from "react";
import { DataTable, type DataColumn } from "@/components/composites/DataTable";
import { Drawer } from "@/components/ui/Drawer";
import { PageHeader } from "@/pages/shared/PageHeader";
import { useEntitiesStore } from "@/stores/entities-store";

export default function TrainingsPage() {
  const trainings = Object.values(useEntitiesStore((state) => state.trainings));
  const people = useEntitiesStore((state) => state.people);
  const [openId, setOpenId] = useState<string>();
  const training = openId ? useEntitiesStore.getState().trainings[openId] : undefined;
  const columns: DataColumn<(typeof trainings)[number]>[] = [
    { key: "name", label: "Training", render: (item) => item.title },
    { key: "rate", label: "Completion", render: (item) => `${item.completionRate}%` },
    { key: "owner", label: "Owner", render: (item) => item.ownerId },
    { key: "assigned", label: "Assigned", render: (item) => item.assignments.length },
    { key: "completed", label: "Completed", render: (item) => item.assignments.filter((assignment) => assignment.status === "completed").length },
    { key: "progress", label: "In progress", render: (item) => item.assignments.filter((assignment) => assignment.status === "in_progress").length },
    { key: "overdue", label: "Overdue", render: (item) => item.assignments.filter((assignment) => assignment.status === "overdue").length },
    { key: "id", label: "ID", render: (item) => item.id },
  ];
  return (
    <div className="page-shell grid gap-4">
      <PageHeader title="Trainings" />
      <DataTable items={trainings} columns={columns} rowKey={(item) => item.id} onRowClick={(item) => setOpenId(item.id)} />
      <Drawer open={Boolean(training)} onClose={() => setOpenId(undefined)} title={training?.title ?? ""}>
        <div className="grid gap-2">
          {training?.assignments.map((assignment) => <div key={assignment.id} className="rounded-[var(--radius-control)] border border-[var(--border-subtle)] px-3 py-2">{people[assignment.personId]?.name} · {assignment.status}</div>)}
        </div>
      </Drawer>
    </div>
  );
}
