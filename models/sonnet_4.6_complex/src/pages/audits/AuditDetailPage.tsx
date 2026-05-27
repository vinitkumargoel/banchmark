import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { format } from "date-fns";
import { clsx } from "clsx";
import { useEntitiesStore } from "../../stores/entitiesStore";
import { PEOPLE } from "../../data/people";
import { Badge } from "../../components/ui/Badge";
import { Tabs, TabPanel } from "../../components/ui/Tabs";
import { ActivityTimeline } from "../../components/grc/ActivityTimeline";
import { Button } from "../../components/ui/Button";
import { FRAMEWORK_NAMES } from "../../types";
import type { AuditState, EvidenceRequest } from "../../types";

const STATE_ORDER: AuditState[] = ["scoping", "fieldwork", "remediation", "issued", "closed"];
const STATE_LABELS: Record<AuditState, string> = {
  scoping: "Scoping", fieldwork: "Fieldwork", remediation: "Remediation", issued: "Issued", closed: "Closed",
};
const STATE_VARIANT: Record<AuditState, "default" | "info" | "warning" | "success" | "danger"> = {
  scoping: "default", fieldwork: "info", remediation: "warning", issued: "success", closed: "default",
};
const FINDING_SEVERITY_VARIANT = { critical: "danger" as const, high: "warning" as const, medium: "info" as const, low: "default" as const };
const REQUEST_STATUS_VARIANT = {
  requested: "default" as const, provided: "info" as const, accepted: "success" as const, rejected: "danger" as const,
};

const KANBAN_COLUMNS: Array<{ id: EvidenceRequest["status"]; label: string }> = [
  { id: "requested", label: "Requested" },
  { id: "provided", label: "Provided" },
  { id: "accepted", label: "Accepted" },
  { id: "rejected", label: "Rejected" },
];

export default function AuditDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { audits, updateEvidenceRequestStatus } = useEntitiesStore();
  const [activeTab, setActiveTab] = useState("overview");

  const audit = audits.find((a) => a.id === id);
  if (!audit) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-3">
        <p className="text-sm text-[var(--text-secondary)]">Audit not found.</p>
        <Button variant="secondary" onClick={() => navigate("/app/audits")}>Back to Audits</Button>
      </div>
    );
  }

  const lead = PEOPLE.find((p) => p.id === audit.leadId);
  const openFindings = audit.findings.filter((f) => f.status === "open").length;
  const currentStateIdx = STATE_ORDER.indexOf(audit.state);

  const tabsWithCounts = [
    { id: "overview", label: "Overview" },
    { id: "evidence", label: "Evidence", count: audit.evidenceRequests.length },
    { id: "findings", label: "Findings", count: audit.findings.length },
    { id: "activity", label: "Activity", count: audit.activity.length },
  ];

  return (
    <div className="flex flex-col h-full">
      <div className="px-6 py-4 border-b border-[var(--border-subtle)] flex items-center gap-3">
        <button onClick={() => navigate("/app/audits")} className="text-[var(--text-tertiary)] hover:text-[var(--text-primary)]">
          <ArrowLeft size={16} />
        </button>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-[var(--text-tertiary)]">{audit.id}</span>
            <Badge variant={STATE_VARIANT[audit.state]}>{STATE_LABELS[audit.state]}</Badge>
            {openFindings > 0 && <Badge variant="warning">{openFindings} open finding{openFindings !== 1 ? "s" : ""}</Badge>}
          </div>
          <h1 className="text-base font-semibold text-[var(--text-primary)] truncate mt-0.5">{audit.name}</h1>
        </div>
      </div>

      {/* State stepper */}
      <div className="px-6 py-3 border-b border-[var(--border-subtle)] flex items-center gap-2 overflow-x-auto">
        {STATE_ORDER.map((s, i) => {
          const done = i < currentStateIdx;
          const active = i === currentStateIdx;
          return (
            <div key={s} className="flex items-center gap-2 shrink-0">
              <div className={clsx(
                "w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center",
                done ? "bg-[var(--success-fg)] text-white" :
                active ? "bg-[var(--accent)] text-[var(--accent-fg)]" :
                "bg-[var(--bg-surface-2)] text-[var(--text-tertiary)]"
              )}>
                {done ? "✓" : i + 1}
              </div>
              <span className={clsx("text-xs whitespace-nowrap",
                active ? "text-[var(--text-primary)] font-medium" : "text-[var(--text-tertiary)]"
              )}>{STATE_LABELS[s]}</span>
              {i < STATE_ORDER.length - 1 && <div className={clsx("w-8 h-px", done ? "bg-[var(--success-fg)]" : "bg-[var(--border)]")} />}
            </div>
          );
        })}
      </div>

      <Tabs tabs={tabsWithCounts} activeTab={activeTab} onChange={setActiveTab} size="sm" className="px-6 border-b border-[var(--border-subtle)]" />

      <div className="flex-1 overflow-y-auto">
        <TabPanel id="overview" activeTab={activeTab} className="p-6 max-w-2xl space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {[
              ["Auditor", audit.auditor],
              ["Framework", FRAMEWORK_NAMES[audit.frameworkKey]],
              ["Lead", lead?.name ?? "—"],
              ["Start Date", format(new Date(audit.startDate), "MMM d, yyyy")],
              ["End Date", format(new Date(audit.endDate), "MMM d, yyyy")],
              ["Evidence Requests", `${audit.evidenceRequests.filter(r => r.status === "accepted").length} / ${audit.evidenceRequests.length} accepted`],
            ].map(([label, value]) => (
              <div key={label}>
                <label className="text-xs font-medium text-[var(--text-secondary)]">{label}</label>
                <p className="text-sm text-[var(--text-primary)] mt-1">{value}</p>
              </div>
            ))}
          </div>
        </TabPanel>

        <TabPanel id="evidence" activeTab={activeTab} className="p-6">
          {audit.evidenceRequests.length === 0 ? (
            <p className="text-sm text-[var(--text-tertiary)]">No evidence requests yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 min-h-[300px]">
              {KANBAN_COLUMNS.map((col) => {
                const cards = audit.evidenceRequests.filter((r) => r.status === col.id);
                return (
                  <div key={col.id} className="rounded-[6px] bg-[var(--bg-surface-2)] p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wide">{col.label}</span>
                      <span className="text-xs text-[var(--text-tertiary)]">{cards.length}</span>
                    </div>
                    <div className="space-y-2">
                      {cards.map((req) => {
                        const assignee = PEOPLE.find((p) => p.id === req.assignedToId);
                        return (
                          <div key={req.id} className="bg-[var(--bg-app)] rounded-[6px] border border-[var(--border)] p-3">
                            <p className="text-xs font-medium text-[var(--text-primary)] mb-1">{req.title}</p>
                            <p className="text-[10px] text-[var(--text-tertiary)] mb-2 line-clamp-2">{req.description}</p>
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] text-[var(--text-tertiary)]">{assignee?.name ?? "—"}</span>
                              <Badge variant={REQUEST_STATUS_VARIANT[req.status]} className="text-[10px]">{req.status}</Badge>
                            </div>
                            {col.id !== "accepted" && col.id !== "rejected" && (
                              <div className="flex gap-1 mt-2">
                                {col.id === "requested" && (
                                  <button onClick={() => updateEvidenceRequestStatus(audit.id, req.id, "provided")}
                                    className="text-[10px] px-2 py-0.5 rounded bg-[var(--accent)] text-[var(--accent-fg)] font-medium">Mark provided</button>
                                )}
                                {col.id === "provided" && (<>
                                  <button onClick={() => updateEvidenceRequestStatus(audit.id, req.id, "accepted")}
                                    className="text-[10px] px-2 py-0.5 rounded bg-[var(--success-fg)] text-white font-medium">Accept</button>
                                  <button onClick={() => updateEvidenceRequestStatus(audit.id, req.id, "rejected")}
                                    className="text-[10px] px-2 py-0.5 rounded bg-[var(--danger-fg)] text-white font-medium">Reject</button>
                                </>)}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </TabPanel>

        <TabPanel id="findings" activeTab={activeTab} className="p-6">
          {audit.findings.length === 0 ? (
            <p className="text-sm text-[var(--text-tertiary)]">No findings recorded.</p>
          ) : (
            <div className="space-y-3">
              {audit.findings.map((finding) => (
                <div key={finding.id} className="rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface)] p-4">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-xs text-[var(--text-tertiary)]">{finding.id}</span>
                        <Badge variant={FINDING_SEVERITY_VARIANT[finding.severity]}>{finding.severity}</Badge>
                        <Badge variant={finding.status === "open" ? "warning" : finding.status === "remediated" ? "success" : "default"}>
                          {finding.status}
                        </Badge>
                      </div>
                      <h4 className="text-sm font-semibold text-[var(--text-primary)]">{finding.title}</h4>
                    </div>
                    <span className="text-xs text-[var(--text-tertiary)] shrink-0">Due {format(new Date(finding.dueDate), "MMM d, yyyy")}</span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{finding.description}</p>
                  <p className="text-[10px] text-[var(--text-tertiary)] mt-2">Control: {finding.controlId}</p>
                </div>
              ))}
            </div>
          )}
        </TabPanel>

        <TabPanel id="activity" activeTab={activeTab} className="p-6">
          <ActivityTimeline events={audit.activity} />
        </TabPanel>
      </div>
    </div>
  );
}
