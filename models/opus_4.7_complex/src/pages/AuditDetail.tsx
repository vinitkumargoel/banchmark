// file: src/pages/AuditDetail.tsx
import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { FileText } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Tabs, Badge, Kanban, Avatar, type KanbanColumn } from "@/components/ui";
import { StateStepper, type StepperStep } from "@/components/grc/StateStepper";
import { ActivityTimeline } from "@/components/grc/ActivityTimeline";
import { useEntitiesStore } from "@/stores/entitiesStore";
import { usePeopleMap } from "@/hooks/usePeopleMap";
import { useTrackRecent } from "@/hooks/useTrackRecent";
import { findingSeverityMeta, evidenceRequestMeta } from "@/lib/governance";
import { AUDIT_STATE_ORDER, EVIDENCE_REQUEST_ORDER, type EvidenceRequestStatus } from "@/types/enums";
import { formatDate } from "@/lib/format";
import NotFound from "./NotFound";

const TABS = [{ value: "overview", label: "Overview" }, { value: "findings", label: "Findings" }, { value: "evidence", label: "Evidence requests" }, { value: "timeline", label: "Timeline" }, { value: "files", label: "Files" }];
const FILES = [{ name: "SOC2-control-matrix.xlsx", size: "84 KB" }, { name: "Network-diagram.pdf", size: "1.2 MB" }, { name: "Pen-test-report.pdf", size: "640 KB" }, { name: "Access-review-Q1.csv", size: "22 KB" }];

export default function AuditDetail() {
  const { id } = useParams<{ id: string }>();
  const audit = useEntitiesStore((s) => s.audits.find((a) => a.id === id));
  const controls = useEntitiesStore((s) => s.controls);
  const setReq = useEntitiesStore((s) => s.setEvidenceRequestStatus);
  const peopleMap = usePeopleMap();
  const [tab, setTab] = useState("overview");
  const codeOf = useMemo(() => new Map(controls.map((c) => [c.id, c.code])), [controls]);
  useTrackRecent(audit ? { type: "audit", id: audit.id, label: audit.code, title: audit.name } : null);

  if (!audit) return <NotFound />;
  const current = AUDIT_STATE_ORDER.indexOf(audit.state);
  const steps: StepperStep[] = AUDIT_STATE_ORDER.map((s, i) => ({ label: s.charAt(0).toUpperCase() + s.slice(1), at: i <= current ? audit.stateHistory.find((h) => h.state === s)?.at ?? null : null }));
  const cols: KanbanColumn[] = EVIDENCE_REQUEST_ORDER.map((s) => ({ id: s, title: evidenceRequestMeta(s).label, tone: evidenceRequestMeta(s).dot }));

  return (
    <div>
      <PageHeader title={audit.name} description={`${audit.firmName} · lead ${audit.leadAuditor}`}>
        <div className="pb-3"><Tabs items={TABS} value={tab} onChange={setTab} /></div>
      </PageHeader>
      <div className="space-y-5 p-4 sm:p-6">
        <div className="rounded-card border border-subtle bg-surface p-5"><StateStepper steps={steps} current={current} /></div>

        {tab === "overview" && (
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-card border border-subtle bg-surface p-4 text-[13px]">
              <p className="overline mb-2 text-tertiary">Scope</p>
              <p className="tnum text-secondary">{formatDate(audit.scopeStart)} → {formatDate(audit.scopeEnd)}</p>
              <p className="mt-3 text-secondary">{audit.findings.length} findings · {audit.evidenceRequests.length} evidence requests</p>
            </div>
            <div className="rounded-card border border-subtle bg-surface p-4">
              <p className="overline mb-2 text-tertiary">Milestones</p>
              <div className="space-y-1.5">
                {audit.milestones.map((m) => (
                  <div key={m.id} className="flex items-center justify-between text-[13px]">
                    <span className={m.done ? "text-tertiary line-through" : "text-secondary"}>{m.name}</span>
                    <span className="tnum text-tertiary">{formatDate(m.date)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        {tab === "findings" && (
          <div className="space-y-2">
            {audit.findings.map((f) => (
              <div key={f.id} className="rounded-card border border-subtle bg-surface p-3">
                <div className="flex items-center gap-2">
                  <Badge tone={findingSeverityMeta(f.severity).badge}>{findingSeverityMeta(f.severity).label}</Badge>
                  <span className="font-mono text-[11px] text-tertiary">{f.code}</span>
                  <span className="text-[13px] font-medium text-primary">{f.title}</span>
                  <Badge tone="neutral" className="ml-auto">{f.status.replace("_", " ")}</Badge>
                </div>
                <p className="mt-1.5 text-[13px] text-secondary">{f.response}</p>
                <p className="mt-1 text-[12px] text-tertiary">Control {codeOf.get(f.controlId)} · remediation due {formatDate(f.remediationDue)}</p>
              </div>
            ))}
          </div>
        )}
        {tab === "evidence" && (
          <Kanban columns={cols} items={audit.evidenceRequests} itemId={(r) => r.id} columnOf={(r) => r.status}
            onMove={(rid, col) => setReq(audit.id, rid, col as EvidenceRequestStatus)}
            renderCard={(r) => (<div><p className="text-[13px] text-primary">{r.name}</p><p className="mt-1 font-mono text-[11px] text-tertiary">{codeOf.get(r.controlId)}</p></div>)} />
        )}
        {tab === "timeline" && <div className="max-w-2xl rounded-card border border-subtle bg-surface p-4"><ActivityTimeline events={audit.activity} peopleMap={peopleMap} /></div>}
        {tab === "files" && (
          <div className="max-w-2xl space-y-2">
            {FILES.map((file) => (
              <div key={file.name} className="flex items-center gap-3 rounded-card border border-subtle bg-surface p-3">
                <FileText className="size-4 text-tertiary" aria-hidden />
                <span className="flex-1 text-[13px] text-primary">{file.name}</span>
                <span className="tnum text-[12px] text-tertiary">{file.size}</span>
                <Avatar name={peopleMap.get(audit.ownerId)?.name ?? "?"} size="xs" decorative />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
