import { useState } from "react";
import { useParams } from "react-router-dom";
import { Badge, Card, Tabs } from "@/components/ui";
import { PageFrame } from "./_shared/PageFrame";
import { useEntitiesStore } from "@/stores/useEntitiesStore";

export function IncidentDetailPage(): JSX.Element {
  const { id = "" } = useParams();
  const incident = useEntitiesStore((state) => state.incidents[id]);
  const [tab, setTab] = useState("overview");
  if (!incident) return <PageFrame title="Incident"><div>Not found</div></PageFrame>;
  return <PageFrame title={incident.title}><div className="space-y-4"><div className="flex flex-wrap gap-2">{["open", "investigating", "mitigated", "resolved", "closed"].map((state) => <Badge key={state} tone={state === incident.state ? "info" : "neutral"}>{state}</Badge>)}</div><Tabs tabs={[{ id: "overview", label: "Overview" }, { id: "timeline", label: "Timeline" }, { id: "affected", label: "Affected" }, { id: "post", label: "Post-mortem" }, { id: "activity", label: "Activity" }]} activeId={tab} onChange={setTab} />{tab === "overview" ? <Card className="p-[var(--card-pad)]">{incident.postMortem}</Card> : tab === "timeline" ? <div className="space-y-2">{incident.timeline.map((entry) => <Card key={entry.id} className="p-[var(--card-pad)] text-sm">{entry.title}</Card>)}</div> : <Card className="p-[var(--card-pad)] text-sm text-[var(--text-secondary)]">Detail view.</Card>}</div></PageFrame>;
}
