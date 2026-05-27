import { useState } from "react";
import { useParams } from "react-router-dom";
import { Badge, Button, Card, Tabs } from "@/components/ui";
import { PageFrame } from "./_shared/PageFrame";
import { useEntitiesStore } from "@/stores/useEntitiesStore";

export function AuditDetailPage(): JSX.Element {
  const { id = "" } = useParams();
  const audit = useEntitiesStore((state) => state.audits[id]);
  const [tab, setTab] = useState("overview");
  if (!audit) return <PageFrame title="Audit"><div>Not found</div></PageFrame>;
  return <PageFrame title={audit.name} actions={<Button size="sm">Export</Button>}><div className="space-y-4"><div className="flex flex-wrap gap-2">{["scoping", "fieldwork", "remediation", "issued", "closed"].map((state) => <Badge key={state} tone={state === audit.state ? "info" : "neutral"}>{state}</Badge>)}</div><Tabs tabs={[{ id: "overview", label: "Overview" }, { id: "findings", label: "Findings" }, { id: "requests", label: "Evidence requests" }, { id: "timeline", label: "Timeline" }, { id: "files", label: "Files" }]} activeId={tab} onChange={setTab} />{tab === "findings" ? <div className="space-y-2">{audit.findings.map((finding) => <Card key={finding.id} className="p-[var(--card-pad)]"><div className="font-medium">{finding.title}</div><div className="text-sm text-[var(--text-secondary)]">{finding.response}</div></Card>)}</div> : tab === "requests" ? <div className="grid gap-3 md:grid-cols-4">{["requested", "provided", "accepted", "rejected"].map((state) => <Card key={state} className="p-[var(--card-pad)]"><div className="text-sm font-medium">{state}</div>{audit.evidenceRequests.filter((request) => request.status === state).map((request) => <div key={request.id} className="mt-2 text-xs text-[var(--text-secondary)]">{request.title}</div>)}</Card>)}</div> : <Card className="p-[var(--card-pad)] text-sm text-[var(--text-secondary)]">Audit detail coming soon.</Card>}</div></PageFrame>;
}
