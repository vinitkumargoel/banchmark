// file: src/pages/incidents/IncidentDetailPage.tsx
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { format } from "date-fns";
import { ArrowLeft, Clock } from "lucide-react";
import type { ID } from "../../types";
import { useEntitiesStore } from "../../stores/useEntitiesStore";
import { Tabs } from "../../components/ui/Tabs";
import { Badge } from "../../components/ui/Badge";
import { Card } from "../../components/ui/Card";
import { Avatar } from "../../components/ui/Avatar";

const severityColors: Record<string, "danger" | "warning" | "info"> = {
  sev1: "danger", sev2: "warning", sev3: "info", sev4: "neutral" as "info",
};
const stateSteps = ["open", "investigating", "mitigated", "resolved", "closed"];
const stateColors: Record<string, "danger" | "warning" | "info" | "success"> = {
  open: "danger", investigating: "warning", mitigated: "info", resolved: "info", closed: "success",
};

export default function IncidentDetailPage() {
  const { id } = useParams<{ id: ID }>();
  const navigate = useNavigate();
  const incidents = useEntitiesStore((s) => s.incidents);
  const people = useEntitiesStore((s) => s.people);
  const [tab, setTab] = useState("overview");

  const incident = incidents.find((inc) => inc.id === id);
  if (!incident) return <div className="p-6 text-text-secondary">Incident not found.</div>;

  const owner = people.find((p) => p.id === incident.ownerId);
  const currentIdx = stateSteps.indexOf(incident.state);

  return (
    <div className="p-6">
      <button onClick={() => navigate("/app/incidents")} className="flex items-center gap-1 text-[13px] text-text-secondary hover:text-text-primary mb-4">
        <ArrowLeft className="h-4 w-4" /> Back to Incidents
      </button>

      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-[22px] font-semibold text-text-primary">{incident.title}</h1>
            <Badge variant={severityColors[incident.severity] as "danger" | "warning" | "info"}>{incident.severity.toUpperCase()}</Badge>
            <Badge variant={stateColors[incident.state] as "danger" | "warning" | "info" | "success"}>{incident.state}</Badge>
          </div>
          <div className="text-[13px] text-text-secondary mt-1">
            Detected: {format(new Date(incident.detectedAt), "MMM d, yyyy h:mm a")}
            {incident.timeToMitigate && <span className="ml-2">· Mitigated in {incident.timeToMitigate}m</span>}
            {incident.timeToResolve && <span className="ml-2">· Resolved in {incident.timeToResolve}m</span>}
          </div>
        </div>
        {owner && <Avatar name={owner.name} size="md" />}
      </div>

      {/* State machine */}
      <div className="flex items-center gap-1 mb-6 overflow-x-auto pb-2">
        {stateSteps.map((step, i) => (
          <div key={step} className="flex items-center gap-1">
            <span className={`px-2.5 py-1 rounded text-[11px] font-medium ${
              i < currentIdx ? "bg-[var(--success-bg)] text-[var(--success-fg)]" :
              i === currentIdx ? "bg-[var(--info-bg)] text-[var(--info-fg)] ring-1 ring-[var(--info-fg)]" :
              "bg-bg-surface-2 text-text-tertiary"
            }`}>{step}</span>
            {i < stateSteps.length - 1 && <span className="text-text-tertiary text-[10px]">→</span>}
          </div>
        ))}
      </div>

      <Tabs tabs={[
        { id: "overview", label: "Overview" },
        { id: "timeline", label: `Timeline (${incident.timeline.length})` },
        { id: "affected", label: "Affected" },
        { id: "postmortem", label: "Post-mortem" },
        { id: "activity", label: "Activity" },
      ]} activeTab={tab} onChange={setTab}>
        {tab === "overview" && (
          <Card>
            <p className="text-[14px] text-text-secondary leading-relaxed">{incident.description}</p>
            <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-border-subtle text-[13px]">
              <div><span className="text-text-tertiary">Severity:</span> <span className="text-text-primary uppercase">{incident.severity}</span></div>
              <div><span className="text-text-tertiary">State:</span> <span className="text-text-primary capitalize">{incident.state}</span></div>
              <div><span className="text-text-tertiary">TtM:</span> <span className="text-text-primary">{incident.timeToMitigate ? `${incident.timeToMitigate}m` : "—"}</span></div>
              <div><span className="text-text-tertiary">TtR:</span> <span className="text-text-primary">{incident.timeToResolve ? `${incident.timeToResolve}m` : "—"}</span></div>
            </div>
          </Card>
        )}
        {tab === "timeline" && (
          <div className="relative pl-6 border-l-2 border-border-subtle space-y-3">
            {incident.timeline.length === 0 ? (
              <p className="text-[13px] text-text-tertiary">No timeline events.</p>
            ) : incident.timeline.map((e) => (
              <div key={e.id} className="relative -left-[25px] flex items-start gap-2">
                <Clock className="mt-0.5 h-3.5 w-3.5 text-text-tertiary" />
                <div>
                  <div className="text-[13px] text-text-primary">{e.description}</div>
                  <div className="text-[11px] text-text-tertiary">{format(new Date(e.timestamp), "MMM d, h:mm a")} · {e.action}</div>
                </div>
              </div>
            ))}
          </div>
        )}
        {tab === "affected" && (
          <div className="space-y-2">
            {incident.affectedSystems.length === 0 ? (
              <p className="text-[13px] text-text-tertiary py-4">No affected systems listed.</p>
            ) : incident.affectedSystems.map((s) => (
              <div key={s} className="p-2 rounded border border-border-subtle text-[13px] text-text-primary">{s}</div>
            ))}
          </div>
        )}
        {tab === "postmortem" && (
          <Card>
            {incident.postMortem ? (
              <p className="text-[14px] text-text-secondary leading-relaxed whitespace-pre-wrap">{incident.postMortem}</p>
            ) : (
              <p className="text-[13px] text-text-tertiary py-4">No post-mortem available.</p>
            )}
          </Card>
        )}
        {tab === "activity" && (
          <div className="relative pl-6 border-l-2 border-border-subtle space-y-3">
            {incident.activity.length === 0 ? (
              <p className="text-[13px] text-text-tertiary">No activity recorded.</p>
            ) : incident.activity.map((a) => (
              <div key={a.id} className="relative -left-[25px] flex items-start gap-2">
                <Clock className="mt-0.5 h-3.5 w-3.5 text-text-tertiary" />
                <div>
                  <div className="text-[13px] text-text-primary">{a.description}</div>
                  <div className="text-[11px] text-text-tertiary">{a.actorName} · {format(new Date(a.timestamp), "MMM d, h:mm a")}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Tabs>
    </div>
  );
}
