import { useParams } from "react-router-dom";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Tabs } from "@/components/ui/Tabs";
import { PageHeader } from "@/pages/shared/PageHeader";
import { useEntitiesStore } from "@/stores/entities-store";

export default function IncidentDetailPage() {
  const { id = "" } = useParams();
  const incident = useEntitiesStore((state) => state.incidents[id]);
  const [tab, setTab] = useState("overview");
  if (!incident) return null;
  return (
    <div className="page-shell grid gap-4">
      <PageHeader title={incident.title} />
      <div className="grid grid-cols-5 gap-2">{["open", "investigating", "mitigated", "resolved", "closed"].map((state) => <Card key={state} className={incident.state === state ? "border-[var(--border-strong)]" : undefined}>{state}</Card>)}</div>
      <Tabs value={tab} onChange={setTab} items={[{ label: "Overview", value: "overview" }, { label: "Timeline", value: "timeline" }, { label: "Affected", value: "affected" }, { label: "Post-mortem", value: "post" }, { label: "Activity", value: "activity" }]} />
      {tab === "overview" ? <Card><Badge value={incident.severity} /><p className="mt-3 text-sm text-[var(--text-secondary)]">{incident.summary}</p></Card> : null}
      {tab === "timeline" ? <div className="grid gap-3">{incident.timeline.map((item) => <Card key={item.id}>{item.title} · {item.at.slice(0, 16)}</Card>)}</div> : null}
      {tab === "affected" ? <div className="grid gap-3">{incident.affectedSystems.map((system) => <Card key={system}>{system}</Card>)}</div> : null}
      {tab === "post" ? <Card>{incident.postMortem}</Card> : null}
      {tab === "activity" ? <div className="grid gap-3">{incident.activity.map((item) => <Card key={item.id}>{item.action}</Card>)}</div> : null}
    </div>
  );
}
