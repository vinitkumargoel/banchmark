// file: src/pages/audits/AuditDetailPage.tsx
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { format } from "date-fns";
import { ArrowLeft, Clock, CheckCircle2, Circle } from "lucide-react";
import type { ID } from "../../types";
import { useEntitiesStore } from "../../stores/useEntitiesStore";
import { Tabs } from "../../components/ui/Tabs";
import { Badge } from "../../components/ui/Badge";
import { Card } from "../../components/ui/Card";

const stateSteps = ["scoping", "fieldwork", "remediation", "issued", "closed"];
const stateColors: Record<string, "info" | "warning" | "success" | "danger"> = {
  scoping: "info", fieldwork: "warning", remediation: "danger", issued: "info", closed: "success",
};

export default function AuditDetailPage() {
  const { id } = useParams<{ id: ID }>();
  const navigate = useNavigate();
  const audits = useEntitiesStore((s) => s.audits);
  const people = useEntitiesStore((s) => s.people);
  const [tab, setTab] = useState("overview");

  const audit = audits.find((a) => a.id === id);
  if (!audit) return <div className="p-6 text-text-secondary">Audit not found.</div>;

  const owner = people.find((p) => p.id === audit.internalOwnerId);
  const currentIdx = stateSteps.indexOf(audit.state);

  return (
    <div className="p-6">
      <button onClick={() => navigate("/app/audits")} className="flex items-center gap-1 text-[13px] text-text-secondary hover:text-text-primary mb-4">
        <ArrowLeft className="h-4 w-4" /> Back to Audits
      </button>

      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-[22px] font-semibold text-text-primary">{audit.name}</h1>
            <Badge variant={stateColors[audit.state] as "info" | "warning" | "success" | "danger"}>{audit.state}</Badge>
          </div>
          <div className="text-[13px] text-text-secondary mt-1">
            {audit.frameworkKey.toUpperCase()} · Lead: {audit.leadAuditor}
            {owner && <span className="ml-2">· Internal: {owner.name}</span>}
          </div>
        </div>
      </div>

      {/* State stepper */}
      <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
        {stateSteps.map((step, i) => (
          <div key={step} className="flex items-center gap-2">
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-[12px] font-medium ${
              i < currentIdx ? "bg-[var(--success-bg)] text-[var(--success-fg)]" :
              i === currentIdx ? "bg-[var(--info-bg)] text-[var(--info-fg)]" :
              "bg-bg-surface-2 text-text-tertiary"
            }`}>
              {i < currentIdx ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Circle className="h-3.5 w-3.5" />}
              {step}
            </div>
            {i < stateSteps.length - 1 && <div className={`w-8 h-px ${i < currentIdx ? "bg-[var(--success-fg)]" : "bg-border"}`} />}
          </div>
        ))}
      </div>

      <Tabs tabs={[
        { id: "overview", label: "Overview" },
        { id: "findings", label: `Findings (${audit.findings.length})` },
        { id: "evidence", label: `Evidence Requests (${audit.evidenceRequests.length})` },
        { id: "timeline", label: "Timeline" },
      ]} activeTab={tab} onChange={setTab}>
        {tab === "overview" && (
          <div className="space-y-4">
            <Card>
              <div className="grid grid-cols-2 gap-4 text-[13px]">
                <div><span className="text-text-tertiary">Scope:</span> <span className="text-text-primary">{format(new Date(audit.scopeWindow.start), "MMM d, yyyy")} — {format(new Date(audit.scopeWindow.end), "MMM d, yyyy")}</span></div>
                <div><span className="text-text-tertiary">Framework:</span> <span className="text-text-primary uppercase">{audit.frameworkKey}</span></div>
                <div><span className="text-text-tertiary">Lead Auditor:</span> <span className="text-text-primary">{audit.leadAuditor}</span></div>
                <div><span className="text-text-tertiary">Findings:</span> <span className="text-text-primary">{audit.findings.length}</span></div>
              </div>
            </Card>
            <div>
              <h3 className="text-[13px] font-semibold text-text-primary mb-2">Milestones</h3>
              <div className="space-y-2">
                {audit.milestones.map((m) => (
                  <div key={m.label} className="flex items-center gap-2 p-2 rounded border border-border-subtle">
                    {m.completed ? <CheckCircle2 className="h-4 w-4 text-[var(--success-fg)]" /> : <Circle className="h-4 w-4 text-text-tertiary" />}
                    <span className="text-[13px] text-text-primary flex-1">{m.label}</span>
                    <span className="text-[12px] text-text-tertiary">{format(new Date(m.date), "MMM d, yyyy")}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        {tab === "findings" && (
          <div className="space-y-3">
            {audit.findings.length === 0 ? (
              <p className="text-[13px] text-text-tertiary py-4">No findings.</p>
            ) : audit.findings.map((f) => (
              <Card key={f.id}>
                <div className="flex items-start justify-between mb-1">
                  <h4 className="text-[14px] font-medium text-text-primary">{f.title}</h4>
                  <Badge variant={f.status === "open" ? "danger" : f.status === "resolved" ? "success" : "warning"}>{f.status}</Badge>
                </div>
                <p className="text-[12px] text-text-secondary mb-2">{f.description}</p>
                <div className="text-[12px] text-text-tertiary">
                  Remediation due: {format(new Date(f.remediationDueDate), "MMM d, yyyy")}
                </div>
                {f.response && <div className="mt-2 p-2 rounded bg-bg-surface-2 text-[12px] text-text-secondary">Response: {f.response}</div>}
              </Card>
            ))}
          </div>
        )}
        {tab === "evidence" && (
          <div className="space-y-2">
            {audit.evidenceRequests.length === 0 ? (
              <p className="text-[13px] text-text-tertiary py-4">No evidence requests.</p>
            ) : audit.evidenceRequests.map((er) => (
              <div key={er.id} className="flex items-center justify-between p-3 rounded border border-border-subtle">
                <div>
                  <div className="text-[13px] text-text-primary">{er.description}</div>
                  <div className="text-[11px] text-text-tertiary">Due: {format(new Date(er.dueDate), "MMM d, yyyy")}</div>
                </div>
                <Badge variant={er.status === "accepted" ? "success" : er.status === "rejected" ? "danger" : "warning"}>{er.status}</Badge>
              </div>
            ))}
          </div>
        )}
        {tab === "timeline" && (
          <div className="relative pl-6 border-l-2 border-border-subtle space-y-3">
            {audit.activity.length === 0 ? (
              <p className="text-[13px] text-text-tertiary">No activity recorded.</p>
            ) : audit.activity.map((a) => (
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
