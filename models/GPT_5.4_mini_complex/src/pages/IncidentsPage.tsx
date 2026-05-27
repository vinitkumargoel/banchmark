import { useState } from "react";
import { Link } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";
import { Badge, Card, Tabs } from "@/components/ui";
import { PageFrame } from "./_shared/PageFrame";
import { useEntitiesStore } from "@/stores/useEntitiesStore";

export function IncidentsPage(): JSX.Element {
  const incidents = useEntitiesStore(useShallow((state) => Object.values(state.incidents)));
  const [tab, setTab] = useState("table");
  return <PageFrame title="Incidents"><div className="space-y-4"><Tabs tabs={[{ id: "table", label: "Table" }, { id: "timeline", label: "Timeline" }]} activeId={tab} onChange={setTab} />{tab === "table" ? <div className="space-y-2">{incidents.map((incident) => <Link key={incident.id} to={`/app/incidents/${incident.id}`}><Card className="flex items-center justify-between p-[var(--card-pad)]"><div><div className="font-medium">{incident.title}</div><div className="text-sm text-[var(--text-secondary)]">{incident.severity}</div></div><Badge tone="neutral">{incident.state}</Badge></Card></Link>)}</div> : <div className="space-y-2">{incidents.slice(0, 10).map((incident) => <Card key={incident.id} className="p-[var(--card-pad)]"><div className="font-medium">{incident.title}</div><div className="text-sm text-[var(--text-secondary)]">{incident.detectedAt}</div></Card>)}</div>}</div></PageFrame>;
}
