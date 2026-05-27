import { useMemo, useState } from "react";
import { ClipboardCheck } from "lucide-react";
import { useAudits, usePeople } from "../stores/entities-store";
import { DataTable, type Column } from "../components/ui/DataTable";
import { Tabs } from "../components/ui/Tabs";
import { Badge } from "../components/ui/Badge";
import { Avatar } from "../components/ui/Avatar";
import { EmptyState } from "../components/ui/EmptyState";
import type { Audit, AuditState } from "../types";
import { format } from "date-fns";

const stateLabels: Record<AuditState, string> = { scoping: "Scoping", fieldwork: "Fieldwork", remediation: "Remediation", issued: "Issued", closed: "Closed" };
const stateColors: Record<AuditState, "info" | "warning" | "success" | "default" | "danger"> = { scoping: "info", fieldwork: "warning", remediation: "danger", issued: "success", closed: "default" };

export default function AuditsPage() {
  const auditsRecord = useAudits();
  const peopleRecord = usePeople();
  const [activeTab, setActiveTab] = useState<string>("all");

  const audits = useMemo(() => Object.values(auditsRecord), [auditsRecord]);
  const people = useMemo(() => Object.values(peopleRecord), [peopleRecord]);

  const personMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const p of people) map[p.id] = p.name;
    return map;
  }, [people]);

  const tabs = [
    { id: "all", label: "All", count: audits.length },
    ...(["scoping", "fieldwork", "remediation", "issued", "closed"] as AuditState[]).map((s) => ({ id: s, label: stateLabels[s], count: audits.filter((a) => a.state === s).length })),
  ];

  const filteredAudits = activeTab === "all" ? audits : audits.filter((a) => a.state === activeTab);

  const columns: Column<Audit>[] = [
    { id: "name", header: "Name", accessor: (row) => <span className="font-medium text-[var(--text-primary)]">{row.name}</span> },
    { id: "framework", header: "Framework", accessor: (row) => <Badge variant="outline">{row.frameworkKey.toUpperCase()}</Badge>, width: "100px" },
    { id: "state", header: "State", accessor: (row) => <Badge variant={stateColors[row.state]}>{stateLabels[row.state]}</Badge>, width: "120px" },
    { id: "auditor", header: "Lead Auditor", accessor: (row) => <span className="text-sm text-[var(--text-secondary)]">{row.leadAuditor}</span>, width: "180px" },
    { id: "owner", header: "Internal Owner", accessor: (row) => <div className="flex items-center gap-2"><Avatar name={personMap[row.ownerId] ?? "Unknown"} size="sm" /><span className="text-xs text-[var(--text-secondary)]">{personMap[row.ownerId] ?? "Unknown"}</span></div>, width: "140px" },
    { id: "scope", header: "Scope Window", accessor: (row) => <span className="text-xs text-[var(--text-secondary)] tabular-nums">{format(new Date(row.scopeStart), "MMM d")} – {format(new Date(row.scopeEnd), "MMM d, yyyy")}</span>, width: "160px" },
    { id: "findings", header: "Findings", accessor: (row) => <span className="tabular-nums text-sm">{row.findings.length}</span>, width: "80px" },
    { id: "evidence", header: "Evidence %", accessor: (row) => { const total = row.evidenceRequests.length; const completed = row.evidenceRequests.filter((r) => r.status === "accepted").length; const pct = total > 0 ? Math.round((completed / total) * 100) : 0; return <span className="tabular-nums text-sm">{pct}%</span>; }, width: "100px" },
  ];

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-semibold text-[var(--text-primary)]">Audits</h1>
      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
      <DataTable columns={columns} data={filteredAudits} getRowId={(row) => row.id} emptyState={<EmptyState icon={ClipboardCheck} title="No audits found" description="No audits match the selected filter." />} />
    </div>
  );
}
