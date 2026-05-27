import { useState } from "react";
import { useParams } from "react-router-dom";
import { IncidentBadge } from "../../components/grc/StatusPills";
import { Card, Tabs } from "../../components/ui";
import { useEntitiesStore } from "../../stores/entities";

export default function IncidentDetailPage() {
  const { id } = useParams();
  const [tab, setTab] = useState("overview");
  const incident = useEntitiesStore((state) => id ? state.incidents[id] : undefined);
  if (!incident) return <Card>Incident not found.</Card>;
  return <div className="page"><div><h1 className="page-title">{incident.title}</h1><IncidentBadge severity={incident.severity} /> <IncidentBadge state={incident.state} /></div><div className="grid grid-cols-5 gap-2">{["open", "investigating", "mitigated", "resolved", "closed"].map((state) => <div key={state} className={`rounded border p-2 text-center text-sm ${state === incident.state ? "border-[var(--accent)]" : "border-[var(--border-subtle)]"}`}>{state}</div>)}</div><Tabs value={tab} onChange={setTab} tabs={["overview", "timeline", "affected", "post-mortem", "activity"].map((value) => ({ value, label: value }))} />{tab === "overview" ? <Card>Detected {new Date(incident.detectedAt).toLocaleString()}</Card> : null}{tab === "timeline" ? <Card>{incident.timeline.map((event) => <div key={event.id}>{event.action}: {event.detail}</div>)}</Card> : null}{tab === "affected" ? <Card>{incident.affected.join(", ")}</Card> : null}{tab === "post-mortem" ? <Card>{incident.postMortem}</Card> : null}{tab === "activity" ? <Card>{incident.activity.map((event) => <div key={event.id}>{event.action}</div>)}</Card> : null}</div>;
}
