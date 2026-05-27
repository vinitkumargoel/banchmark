import { useState } from "react";
import { useShallow } from "zustand/react/shallow";
import { Card, Input, Select, Tabs } from "@/components/ui";
import { PageFrame } from "./_shared/PageFrame";
import { useEntitiesStore } from "@/stores/useEntitiesStore";

export function EvidencePage(): JSX.Element {
  const evidence = useEntitiesStore(useShallow((state) => Object.values(state.evidence)));
  const [view, setView] = useState("table");
  return <PageFrame title="Evidence"><div className="space-y-4"><div className="flex gap-2"><Input data-page-search placeholder="Search evidence" className="max-w-sm" /><Select><option>All types</option></Select><Select><option>All owners</option></Select></div><Tabs tabs={[{ id: "table", label: "Table" }, { id: "calendar", label: "Calendar" }]} activeId={view} onChange={setView} />{view === "table" ? <div className="space-y-2">{evidence.slice(0, 20).map((item) => <Card key={item.id} className="p-[var(--card-pad)]"><div className="font-medium">{item.name}</div><div className="text-sm text-[var(--text-secondary)]">{item.type}</div></Card>)}</div> : <div className="grid gap-2 md:grid-cols-7">{Array.from({ length: 14 }, (_, index) => <Card key={index} className="p-[var(--card-pad)]">{index + 1}</Card>)}</div>}</div></PageFrame>;
}
