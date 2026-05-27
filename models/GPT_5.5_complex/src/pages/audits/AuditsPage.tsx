import { Link } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";
import { AuditStateBadge } from "../../components/grc/StatusPills";
import { PersonName } from "../../components/grc/PersonName";
import { DataTable, Tabs, type Column } from "../../components/ui";
import { useEntitiesStore } from "../../stores/entities";
import type { Audit, AuditState } from "../../types/domain";
import { useState } from "react";

const states: AuditState[] = ["scoping", "fieldwork", "remediation", "issued", "closed"];

export default function AuditsPage() {
  const [state, setState] = useState<AuditState>("fieldwork");
  const audits = useEntitiesStore(useShallow((store) => Object.values(store.audits).filter((audit) => audit.state === state)));
  const columns: Column<Audit>[] = [
    { id: "name", header: "Name", render: (audit) => <Link to={`/app/audits/${audit.id}`}>{audit.name}</Link>, sortValue: (audit) => audit.name },
    { id: "framework", header: "Framework", render: (audit) => audit.frameworkKey, sortValue: (audit) => audit.frameworkKey },
    { id: "state", header: "State", render: (audit) => <AuditStateBadge state={audit.state} />, sortValue: (audit) => audit.state },
    { id: "auditor", header: "Lead auditor", render: (audit) => audit.externalAuditor, sortValue: (audit) => audit.externalAuditor },
    { id: "owner", header: "Owner", render: (audit) => <PersonName id={audit.ownerId} />, sortValue: (audit) => audit.ownerId },
    { id: "findings", header: "Findings", render: (audit) => audit.findings.length, sortValue: (audit) => audit.findings.length },
    { id: "milestone", header: "Next milestone", render: (audit) => audit.milestones[0]?.title ?? "None" },
  ];
  return <div className="page"><h1 className="page-title">Audits</h1><Tabs value={state} onChange={(value) => setState(value as AuditState)} tabs={states.map((value) => ({ value, label: value }))} /><DataTable rows={audits} columns={columns} getId={(audit) => audit.id} sort="name:asc" onSort={() => undefined} /></div>;
}
