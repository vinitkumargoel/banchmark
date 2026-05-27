import { useParams } from "react-router-dom";
import { useState } from "react";
import { Kanban } from "@/components/composites/Kanban";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Tabs } from "@/components/ui/Tabs";
import { PageHeader } from "@/pages/shared/PageHeader";
import { useEntitiesStore } from "@/stores/entities-store";
import { selectCurrentUser } from "@/stores/entities-selectors";

export default function AuditDetailPage() {
  const { id = "" } = useParams();
  const audit = useEntitiesStore((state) => state.audits[id]);
  const currentUser = useEntitiesStore(selectCurrentUser);
  const moveRequest = useEntitiesStore((state) => state.moveAuditEvidenceRequest);
  const [tab, setTab] = useState("overview");
  if (!audit) return null;
  const states = ["scoping", "fieldwork", "remediation", "issued", "closed"];
  return (
    <div className="page-shell grid gap-4">
      <PageHeader title={audit.name} />
      <div className="grid grid-cols-5 gap-2">{states.map((state) => <Card key={state} className={audit.state === state ? "border-[var(--border-strong)]" : undefined}><div className="text-sm">{state}</div></Card>)}</div>
      <Tabs value={tab} onChange={setTab} items={[{ label: "Overview", value: "overview" }, { label: "Findings", value: "findings" }, { label: "Evidence requests", value: "evidence" }, { label: "Timeline", value: "timeline" }, { label: "Files", value: "files" }]} />
      {tab === "overview" ? <Card>{audit.framework} · {audit.leadAuditor}</Card> : null}
      {tab === "findings" ? <div className="grid gap-3">{audit.findings.map((finding) => <Card key={finding.id}><div className="mb-2 font-medium">{finding.title}</div><Badge value={finding.severity} /> <span className="text-sm text-[var(--text-secondary)]">{finding.response}</span></Card>)}</div> : null}
      {tab === "evidence" ? (
        <Kanban
          columns={["requested", "provided", "accepted", "rejected"].map((status) => ({ id: status, title: status, items: audit.evidenceRequests.filter((item) => item.status === status) }))}
          getId={(item) => item.id}
          renderCard={(item) => <Card>{item.title}</Card>}
          onMove={(itemId, columnId) => moveRequest(audit.id, itemId, columnId as (typeof audit.evidenceRequests)[number]["status"], currentUser?.id ?? "per-0001")}
        />
      ) : null}
      {tab === "timeline" ? <div className="grid gap-3">{audit.timeline.map((item) => <Card key={item.id}>{item.action}</Card>)}</div> : null}
      {tab === "files" ? <Card>Auditor files and request exports appear here.</Card> : null}
    </div>
  );
}
