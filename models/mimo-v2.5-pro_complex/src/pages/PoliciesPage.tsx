import { useMemo } from "react";
import { FileSignature, CheckCircle, Clock, XCircle } from "lucide-react";
import { usePolicies, usePeople } from "../stores/entities-store";
import { DataTable, type Column } from "../components/ui/DataTable";
import { Badge } from "../components/ui/Badge";
import { Avatar } from "../components/ui/Avatar";
import { EmptyState } from "../components/ui/EmptyState";
import type { Policy, PolicyState } from "../types";

const stateLabels: Record<PolicyState, string> = { draft: "Draft", in_review: "In Review", approved: "Approved", published: "Published", retired: "Retired" };
const stateColors: Record<PolicyState, "default" | "info" | "warning" | "success" | "danger"> = { draft: "default", in_review: "warning", approved: "success", published: "success", retired: "danger" };

export default function PoliciesPage() {
  const policiesRecord = usePolicies();
  const peopleRecord = usePeople();

  const policies = useMemo(() => Object.values(policiesRecord), [policiesRecord]);
  const people = useMemo(() => Object.values(peopleRecord), [peopleRecord]);

  const personMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const p of people) map[p.id] = p.name;
    return map;
  }, [people]);

  const columns: Column<Policy>[] = [
    { id: "name", header: "Name", accessor: (row) => <span className="font-medium text-[var(--text-primary)]">{row.name}</span> },
    { id: "category", header: "Category", accessor: (row) => <Badge variant="outline">{row.category}</Badge>, width: "120px" },
    { id: "state", header: "State", accessor: (row) => <Badge variant={stateColors[row.state]}>{stateLabels[row.state]}</Badge>, width: "100px" },
    { id: "owner", header: "Owner", accessor: (row) => <div className="flex items-center gap-2"><Avatar name={personMap[row.ownerId] ?? "Unknown"} size="sm" /><span className="text-xs text-[var(--text-secondary)]">{personMap[row.ownerId] ?? "Unknown"}</span></div>, width: "140px" },
    { id: "versions", header: "Versions", accessor: (row) => <span className="tabular-nums text-sm">{row.versions.length}</span>, width: "80px" },
    { id: "approvals", header: "Approvals", accessor: (row) => <div className="flex items-center gap-1">{row.approvals.map((a) => <span key={a.personId}>{a.status === "approved" ? <CheckCircle className="w-4 h-4 text-[var(--success-fg)]" /> : a.status === "rejected" ? <XCircle className="w-4 h-4 text-[var(--danger-fg)]" /> : <Clock className="w-4 h-4 text-[var(--text-tertiary)]" />}</span>)}</div>, width: "100px" },
  ];

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-semibold text-[var(--text-primary)]">Policies</h1>
      <DataTable columns={columns} data={policies} getRowId={(row) => row.id} emptyState={<EmptyState icon={FileSignature} title="No policies found" description="Create your first policy to get started." />} />
    </div>
  );
}
