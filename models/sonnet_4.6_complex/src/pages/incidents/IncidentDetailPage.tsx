import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { format, formatDistanceToNow } from "date-fns";
import { clsx } from "clsx";
import { useEntitiesStore } from "../../stores/entitiesStore";
import { PEOPLE } from "../../data/people";
import { Badge } from "../../components/ui/Badge";
import { Tabs, TabPanel } from "../../components/ui/Tabs";
import { ActivityTimeline } from "../../components/grc/ActivityTimeline";
import { CommentThread } from "../../components/grc/CommentThread";
import { Button } from "../../components/ui/Button";
import { Select } from "../../components/ui/Select";
import type { IncidentSeverity, IncidentState } from "../../types";

const SEV_VARIANT: Record<IncidentSeverity, "danger" | "warning" | "info" | "default"> = {
  sev1: "danger", sev2: "warning", sev3: "info", sev4: "default",
};
const STATE_VARIANT: Record<IncidentState, "danger" | "warning" | "info" | "success" | "default"> = {
  open: "danger", investigating: "warning", mitigated: "info", resolved: "success", closed: "default",
};

const STATES: IncidentState[] = ["open", "investigating", "mitigated", "resolved", "closed"];
const STATE_LABELS: Record<IncidentState, string> = {
  open: "Open", investigating: "Investigating", mitigated: "Mitigated", resolved: "Resolved", closed: "Closed",
};

export default function IncidentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { incidents, updateIncidentState } = useEntitiesStore();
  const [activeTab, setActiveTab] = useState("overview");

  const incident = incidents.find((i) => i.id === id);

  if (!incident) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-3">
        <p className="text-sm text-[var(--text-secondary)]">Incident not found.</p>
        <Button variant="secondary" onClick={() => navigate("/app/incidents")}>Back to Incidents</Button>
      </div>
    );
  }

  const commander = PEOPLE.find((p) => p.id === incident.incidentCommanderId);
  const assignees = PEOPLE.filter((p) => incident.assignedToIds.includes(p.id));
  const currentStateIdx = STATES.indexOf(incident.state);
  const isActive = incident.state === "open" || incident.state === "investigating";

  const tabsWithCounts = [
    { id: "overview", label: "Overview" },
    { id: "timeline", label: "Timeline", count: incident.timeline.length },
    { id: "activity", label: "Activity", count: incident.activity.length },
    { id: "comments", label: "Comments", count: incident.comments.length },
  ];

  return (
    <div className="flex flex-col h-full">
      <div className="px-6 py-4 border-b border-[var(--border-subtle)] flex items-center gap-3">
        <button onClick={() => navigate("/app/incidents")} className="text-[var(--text-tertiary)] hover:text-[var(--text-primary)]">
          <ArrowLeft size={16} />
        </button>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="font-mono text-xs text-[var(--text-tertiary)]">{incident.id}</span>
            <Badge variant={SEV_VARIANT[incident.severity]}>{incident.severity.toUpperCase()}</Badge>
            <Badge variant={STATE_VARIANT[incident.state]}>{STATE_LABELS[incident.state]}</Badge>
            {isActive && <span className="w-2 h-2 rounded-full bg-[var(--danger-fg)] animate-pulse" />}
          </div>
          <h1 className="text-base font-semibold text-[var(--text-primary)] truncate">{incident.title}</h1>
        </div>
        {isActive && (
          <div className="shrink-0">
            <Select
              value={incident.state}
              onChange={(e) => updateIncidentState(incident.id, e.target.value as IncidentState)}
              options={STATES.map((s) => ({ value: s, label: STATE_LABELS[s] }))}
            />
          </div>
        )}
      </div>

      {/* State machine visualization */}
      <div className="px-6 py-3 border-b border-[var(--border-subtle)] flex items-center gap-2 overflow-x-auto">
        {STATES.map((s, i) => {
          const done = i < currentStateIdx;
          const active = i === currentStateIdx;
          return (
            <div key={s} className="flex items-center gap-2 shrink-0">
              <div className={clsx(
                "w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center transition-colors",
                done ? "bg-[var(--success-fg)] text-white" :
                active && isActive ? "bg-[var(--danger-fg)] text-white" :
                active ? "bg-[var(--success-fg)] text-white" :
                "bg-[var(--bg-surface-2)] text-[var(--text-tertiary)]"
              )}>
                {done ? "✓" : i + 1}
              </div>
              <span className={clsx("text-xs whitespace-nowrap",
                active ? "text-[var(--text-primary)] font-medium" : "text-[var(--text-tertiary)]"
              )}>{STATE_LABELS[s]}</span>
              {i < STATES.length - 1 && <div className={clsx("w-8 h-px", done ? "bg-[var(--success-fg)]" : "bg-[var(--border)]")} />}
            </div>
          );
        })}
      </div>

      <Tabs tabs={tabsWithCounts} activeTab={activeTab} onChange={setActiveTab} size="sm" className="px-6 border-b border-[var(--border-subtle)]" />

      <div className="flex-1 overflow-y-auto">
        <TabPanel id="overview" activeTab={activeTab} className="p-6 space-y-5 max-w-2xl">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-[var(--text-secondary)]">Incident Commander</label>
              <p className="text-sm text-[var(--text-primary)] mt-1">{commander?.name ?? "—"}</p>
            </div>
            <div>
              <label className="text-xs font-medium text-[var(--text-secondary)]">Detected At</label>
              <p className="text-sm text-[var(--text-primary)] mt-1">{format(new Date(incident.detectedAt), "MMM d, yyyy HH:mm")}</p>
            </div>
            <div>
              <label className="text-xs font-medium text-[var(--text-secondary)]">Duration</label>
              <p className="text-sm text-[var(--text-primary)] mt-1">
                {incident.resolvedAt
                  ? `${Math.ceil((new Date(incident.resolvedAt).getTime() - new Date(incident.detectedAt).getTime()) / 3600000)}h`
                  : `${formatDistanceToNow(new Date(incident.detectedAt))} (ongoing)`}
              </p>
            </div>
            {incident.resolvedAt && (
              <div>
                <label className="text-xs font-medium text-[var(--text-secondary)]">Resolved At</label>
                <p className="text-sm text-[var(--text-primary)] mt-1">{format(new Date(incident.resolvedAt), "MMM d, yyyy HH:mm")}</p>
              </div>
            )}
            <div>
              <label className="text-xs font-medium text-[var(--text-secondary)]">Assignees</label>
              <p className="text-sm text-[var(--text-primary)] mt-1">{assignees.map((p) => p.name).join(", ") || "—"}</p>
            </div>
            <div>
              <label className="text-xs font-medium text-[var(--text-secondary)]">Linked Controls</label>
              <p className="text-sm text-[var(--text-primary)] mt-1">{incident.linkedControlIds.length > 0 ? incident.linkedControlIds.join(", ") : "None"}</p>
            </div>
          </div>

          <hr className="border-[var(--border-subtle)]" />

          <div>
            <label className="text-xs font-semibold text-[var(--text-tertiary)] uppercase tracking-wide">Affected Systems</label>
            <div className="flex flex-wrap gap-2 mt-2">
              {incident.affectedSystems.map((sys) => (
                <span key={sys} className="px-2 py-0.5 rounded-[4px] text-xs bg-[var(--bg-surface-2)] text-[var(--text-secondary)] border border-[var(--border)]">{sys}</span>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-[var(--text-tertiary)] uppercase tracking-wide">Description</label>
            <p className="text-sm text-[var(--text-secondary)] mt-2 leading-relaxed">{incident.description}</p>
          </div>
        </TabPanel>

        <TabPanel id="timeline" activeTab={activeTab} className="p-6">
          {incident.timeline.length === 0 ? (
            <p className="text-sm text-[var(--text-tertiary)]">No timeline entries recorded.</p>
          ) : (
            <div className="space-y-3">
              {incident.timeline.map((entry) => (
                <div key={entry.id} className="flex gap-3">
                  <span className="text-xs text-[var(--text-tertiary)] w-32 shrink-0 pt-0.5">{format(new Date(entry.timestamp), "MMM d, HH:mm")}</span>
                  <div className="flex-1 border-l border-[var(--border)] pl-3">
                    <p className="text-xs font-medium text-[var(--text-primary)]">{entry.action}</p>
                    <p className="text-xs text-[var(--text-secondary)] mt-0.5">{entry.note}</p>
                    <p className="text-[10px] text-[var(--text-tertiary)] mt-0.5">by {entry.actorName}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </TabPanel>

        <TabPanel id="activity" activeTab={activeTab} className="p-6">
          <ActivityTimeline events={incident.activity} />
        </TabPanel>

        <TabPanel id="comments" activeTab={activeTab} className="p-6">
          <CommentThread comments={incident.comments} />
        </TabPanel>
      </div>
    </div>
  );
}
