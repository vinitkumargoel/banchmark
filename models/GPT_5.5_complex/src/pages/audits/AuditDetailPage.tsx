import { useState } from "react";
import { useParams } from "react-router-dom";
import { AuditStateBadge } from "../../components/grc/StatusPills";
import { Kanban, Card, Tabs } from "../../components/ui";
import { useEntitiesStore } from "../../stores/entities";

const requestStates = ["requested", "provided", "accepted", "rejected"] as const;

export default function AuditDetailPage() {
  const { id } = useParams();
  const [tab, setTab] = useState("overview");
  const audit = useEntitiesStore((state) => id ? state.audits[id] : undefined);
  const move = useEntitiesStore((state) => state.moveAuditEvidence);
  if (!audit) return <Card>Audit not found.</Card>;
  return (
    <div className="page">
      <div><h1 className="page-title">{audit.name}</h1><AuditStateBadge state={audit.state} /></div>
      <div className="grid grid-cols-5 gap-2">{["scoping", "fieldwork", "remediation", "issued", "closed"].map((state) => <div key={state} className={`rounded border p-2 text-center text-sm ${state === audit.state ? "border-[var(--accent)]" : "border-[var(--border-subtle)]"}`}>{state}</div>)}</div>
      <Tabs value={tab} onChange={setTab} tabs={["overview", "findings", "requests", "timeline", "files"].map((value) => ({ value, label: value }))} />
      {tab === "overview" ? <Card><p>Scope window: {new Date(audit.scopeStart).toLocaleDateString()} - {new Date(audit.scopeEnd).toLocaleDateString()}</p><p>Auditor: {audit.externalAuditor}</p></Card> : null}
      {tab === "findings" ? <Card>{audit.findings.map((finding) => <div key={finding.id} className="border-b border-[var(--border-subtle)] py-2">{finding.severity} · {finding.controlId} · {finding.status} · due {new Date(finding.dueDate).toLocaleDateString()}</div>)}</Card> : null}
      {tab === "requests" ? <Kanban columns={requestStates.map((status) => ({ id: status, title: status }))} items={audit.evidenceRequests} getId={(request) => request.id} getStatus={(request) => request.status} onMove={(requestId, status) => move(audit.id, requestId, status)} render={(request) => <div className="text-sm">{request.title}</div>} /> : null}
      {tab === "timeline" ? <Card>{audit.activity.map((event) => <div key={event.id}>{event.action}</div>)}</Card> : null}
      {tab === "files" ? <Card>Engagement letter, population exports, and assessor uploads.</Card> : null}
    </div>
  );
}
