import { useState } from "react";
import { useParams } from "react-router-dom";
import { Card, Tabs } from "../../components/ui";
import { useEntitiesStore } from "../../stores";

const stateOrder = ["open", "investigating", "mitigated", "resolved", "closed"] as const;

export function IncidentDetailPage() {
  const { id = "" } = useParams();
  const incident = useEntitiesStore((state) => state.incidents[id]);
  const people = useEntitiesStore((state) => state.people);
  const [tab, setTab] = useState("overview");
  if (!incident) return null;
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-semibold">{incident.title}</h1>
      <div className="flex flex-wrap gap-2">
        {stateOrder.map((state) => {
          const currentIdx = stateOrder.indexOf(incident.state);
          const idx = stateOrder.indexOf(state);
          const active = idx <= currentIdx;
          return <span key={state} className={`rounded-[6px] px-2 py-1 text-xs ${active ? "bg-[var(--info-bg)] text-[var(--info-fg)]" : "bg-[var(--bg-surface-2)] text-[var(--text-secondary)]"}`}>{state}</span>;
        })}
      </div>
      <Tabs
        value={tab}
        onChange={setTab}
        tabs={[
          { key: "overview", label: "Overview" },
          { key: "timeline", label: "Timeline" },
          { key: "affected", label: "Affected" },
          { key: "post", label: "Post-mortem" },
          { key: "activity", label: "Activity" }
        ]}
      />
      {tab === "overview" ? (
        <Card className="text-sm">
          <div>Severity: {incident.severity.toUpperCase()}</div>
          <div>Owner: {people[incident.ownerId]?.name ?? "Unknown"}</div>
          <div>Detected: {new Date(incident.detectedAt).toLocaleString()}</div>
        </Card>
      ) : null}
      {tab === "timeline" ? (
        <Card className="space-y-2">
          {incident.timeline.map((event) => (
            <div key={event.id} className="rounded-[6px] border border-[var(--border-subtle)] p-2 text-sm">
              <div>{event.state}</div>
              <div className="text-xs text-[var(--text-secondary)]">{new Date(event.at).toLocaleString()}</div>
              <div>{event.note}</div>
            </div>
          ))}
        </Card>
      ) : null}
      {tab === "affected" ? <Card className="text-sm">{incident.affectedSystems.join(", ")}</Card> : null}
      {tab === "post" ? <Card className="text-sm whitespace-pre-wrap">{incident.postMortem}</Card> : null}
      {tab === "activity" ? <Card className="text-sm text-[var(--text-secondary)]">Incident activity feed appears here.</Card> : null}
    </div>
  );
}
