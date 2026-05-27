// file: src/pages/audits/AuditsPage.tsx
import { useNavigate } from "react-router-dom";
import { format } from "date-fns";
import type { Audit } from "../../types";
import { useEntitiesStore } from "../../stores/useEntitiesStore";
import { Badge } from "../../components/ui/Badge";
import { DataTable, type Column } from "../../components/ui/DataTable";
import { EmptyState } from "../../components/ui/EmptyState";

const stateColors: Record<string, "info" | "warning" | "success" | "danger"> = {
  scoping: "info",
  fieldwork: "warning",
  remediation: "danger",
  issued: "success",
  closed: "neutral" as "danger",
};

export default function AuditsPage() {
  const navigate = useNavigate();
  const audits = useEntitiesStore((s) => s.audits);
  const people = useEntitiesStore((s) => s.people);

  const columns: Column<Audit>[] = [
    { key: "name", header: "Name", cell: (r) => <button onClick={() => navigate(`/app/audits/${r.id}`)} className="text-[13px] font-medium hover:text-accent">{r.name}</button> },
    { key: "framework", header: "Framework", cell: (r) => <Badge variant="default">{r.frameworkKey.toUpperCase()}</Badge> },
    { key: "state", header: "State", cell: (r) => <Badge variant={stateColors[r.state] as "info" | "warning" | "success" | "danger"}>{r.state}</Badge> },
    { key: "auditor", header: "Lead Auditor", cell: (r) => <span className="text-[12px]">{r.leadAuditor}</span> },
    { key: "owner", header: "Internal Owner", cell: (r) => { const p = people.find((pp) => pp.id === r.internalOwnerId); return p ? <span className="text-[12px]">{p.name}</span> : null; }},
    { key: "findings", header: "Findings", cell: (r) => <span className="tabular-nums text-[12px]">{r.findings.length}</span> },
    { key: "evidence", header: "Evidence Req", cell: (r) => {
      const done = r.evidenceRequests.filter((e) => e.status === "accepted").length;
      return <span className="text-[12px] tabular-nums">{done}/{r.evidenceRequests.length}</span>;
    }},
    { key: "next", header: "Next Milestone", cell: (r) => {
      const next = r.milestones.find((m) => !m.completed);
      return <span className="text-[12px]">{next ? `${next.label}: ${format(new Date(next.date), "MMM d")}` : "Complete"}</span>;
    }},
  ];

  return (
    <div className="p-6">
      <h1 className="text-[24px] font-semibold text-text-primary mb-6">Audits</h1>
      {audits.length === 0 ? (
        <EmptyState title="No audits found" />
      ) : (
        <DataTable columns={columns} data={audits} keyExtractor={(a) => a.id} selectedIds={new Set()} onSelectionChange={() => {}} />
      )}
    </div>
  );
}