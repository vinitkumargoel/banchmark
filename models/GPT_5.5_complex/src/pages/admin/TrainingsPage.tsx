import { useState } from "react";
import { useShallow } from "zustand/react/shallow";
import { PersonName } from "../../components/grc/PersonName";
import { Card, DataTable, Drawer, Progress, type Column } from "../../components/ui";
import { useEntitiesStore } from "../../stores/entities";
import type { Training } from "../../types/domain";

export default function TrainingsPage() {
  const trainings = useEntitiesStore(useShallow((state) => Object.values(state.trainings)));
  const [open, setOpen] = useState("");
  const training = trainings.find((item) => item.id === open);
  const columns: Column<Training>[] = [
    { id: "title", header: "Training", render: (item) => item.title, sortValue: (item) => item.title },
    { id: "category", header: "Category", render: (item) => item.category, sortValue: (item) => item.category },
    { id: "rate", header: "Completion", render: (item) => <Progress value={rate(item)} label={`${rate(item)}%`} />, sortValue: rate },
    { id: "owner", header: "Owner", render: (item) => <PersonName id={item.ownerId} />, sortValue: (item) => item.ownerId },
  ];
  return <div className="page"><h1 className="page-title">Trainings</h1><Card><DataTable rows={trainings} columns={columns} getId={(item) => item.id} sort="title:asc" onSort={() => undefined} onRowClick={(item) => setOpen(item.id)} /></Card><Drawer open={Boolean(training)} title={training?.title ?? "Training"} onClose={() => setOpen("")}>{training ? <div className="grid gap-2">{training.assignments.map((assignment) => <div key={assignment.personId} className="flex items-center justify-between rounded border border-[var(--border-subtle)] p-2"><PersonName id={assignment.personId} /><span>{assignment.status}</span></div>)}</div> : null}</Drawer></div>;
}

function rate(training: Training): number {
  return Math.round((training.assignments.filter((assignment) => assignment.status === "complete").length / training.assignments.length) * 100);
}
