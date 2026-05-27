import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { AlertTriangle, Plus } from "lucide-react";
import { useRisks, usePeople } from "../stores/entities-store";
import { DataTable, type Column } from "../components/ui/DataTable";
import { FilterBar } from "../components/ui/FilterBar";
import { Badge } from "../components/ui/Badge";
import { Avatar } from "../components/ui/Avatar";
import { StatusDot } from "../components/ui/StatusDot";
import { EmptyState } from "../components/ui/EmptyState";
import { Button } from "../components/ui/Button";
import { Drawer } from "../components/ui/Drawer";
import { getRiskStatusColor, type Risk, type RiskStatus } from "../types";
import { format } from "date-fns";

const statusLabels: Record<RiskStatus, string> = { identified: "Identified", assessed: "Assessed", mitigating: "Mitigating", accepted: "Accepted", closed: "Closed" };

export default function RisksPage() {
  const risksRecord = useRisks();
  const peopleRecord = usePeople();
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") ?? "";
  const [drawerRiskId, setDrawerRiskId] = useState<string | null>(null);

  const risks = useMemo(() => Object.values(risksRecord), [risksRecord]);
  const people = useMemo(() => Object.values(peopleRecord), [peopleRecord]);

  const personMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const p of people) map[p.id] = p.name;
    return map;
  }, [people]);

  const filteredRisks = useMemo(() => {
    if (!search) return risks;
    const q = search.toLowerCase();
    return risks.filter((r) => r.title.toLowerCase().includes(q) || r.id.toLowerCase().includes(q));
  }, [risks, search]);

  const selectedRisk = drawerRiskId ? risks.find((r) => r.id === drawerRiskId) : null;

  const columns: Column<Risk>[] = [
    { id: "id", header: "ID", accessor: (row) => <span className="font-mono text-xs text-[var(--text-secondary)]">{row.id}</span>, width: "120px" },
    { id: "title", header: "Title", accessor: (row) => <span className="font-medium text-[var(--text-primary)] truncate">{row.title}</span> },
    { id: "owner", header: "Owner", accessor: (row) => <div className="flex items-center gap-2"><Avatar name={personMap[row.ownerId] ?? "Unknown"} size="sm" /><span className="text-xs text-[var(--text-secondary)]">{personMap[row.ownerId] ?? "Unknown"}</span></div>, width: "140px" },
    { id: "likelihood", header: "Likelihood", accessor: (row) => <span className="tabular-nums text-sm">{row.likelihood}</span>, width: "80px" },
    { id: "impact", header: "Impact", accessor: (row) => <span className="tabular-nums text-sm">{row.impact}</span>, width: "80px" },
    { id: "score", header: "Score", accessor: (row) => <Badge variant={row.inherentScore >= 15 ? "danger" : row.inherentScore >= 8 ? "warning" : "default"}>{row.inherentScore}</Badge>, width: "80px" },
    { id: "treatment", header: "Treatment", accessor: (row) => <span className="text-xs text-[var(--text-secondary)] capitalize">{row.treatment ?? "—"}</span>, width: "100px" },
    { id: "status", header: "Status", accessor: (row) => <Badge variant={getRiskStatusColor(row.status)}><StatusDot color={getRiskStatusColor(row.status)} />{statusLabels[row.status]}</Badge>, width: "120px" },
    { id: "nextReview", header: "Next Review", accessor: (row) => <span className="text-xs text-[var(--text-secondary)] tabular-nums">{format(new Date(row.nextReview), "MMM d, yyyy")}</span>, width: "120px" },
  ];

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between"><h1 className="text-xl font-semibold text-[var(--text-primary)]">Risks</h1><Button icon={<Plus className="w-4 h-4" />}>New risk</Button></div>
      <FilterBar searchValue={search} onSearchChange={(v) => setSearchParams((prev) => { const n = new URLSearchParams(prev); if (v) n.set("search", v); else n.delete("search"); return n; }, { replace: true })} searchPlaceholder="Search risks…" />
      <DataTable columns={columns} data={filteredRisks} getRowId={(row) => row.id} onRowClick={(row) => setDrawerRiskId(row.id)} emptyState={<EmptyState icon={AlertTriangle} title="No risks found" description="Try adjusting your filters or create a new risk." />} />
      <Drawer open={!!selectedRisk} onClose={() => setDrawerRiskId(null)} title={selectedRisk ? `${selectedRisk.id} — ${selectedRisk.title}` : ""} width={600}>
        {selectedRisk && (
          <div className="space-y-4">
            <div className="flex items-center gap-3"><Badge variant={getRiskStatusColor(selectedRisk.status)}><StatusDot color={getRiskStatusColor(selectedRisk.status)} />{statusLabels[selectedRisk.status]}</Badge><Badge variant={selectedRisk.inherentScore >= 15 ? "danger" : selectedRisk.inherentScore >= 8 ? "warning" : "default"}>Score: {selectedRisk.inherentScore}</Badge></div>
            <div><h4 className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-[0.06em] mb-1">Description</h4><p className="text-sm text-[var(--text-primary)]">{selectedRisk.description}</p></div>
            <div className="grid grid-cols-2 gap-4">
              <div><h4 className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-[0.06em] mb-1">Likelihood</h4><p className="text-2xl font-semibold tabular-nums">{selectedRisk.likelihood}</p></div>
              <div><h4 className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-[0.06em] mb-1">Impact</h4><p className="text-2xl font-semibold tabular-nums">{selectedRisk.impact}</p></div>
              <div><h4 className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-[0.06em] mb-1">Inherent Score</h4><p className="text-2xl font-semibold tabular-nums text-[var(--danger-fg)]">{selectedRisk.inherentScore}</p></div>
              <div><h4 className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-[0.06em] mb-1">Residual Score</h4><p className="text-2xl font-semibold tabular-nums">{selectedRisk.residualScore}</p></div>
            </div>
            {selectedRisk.treatment && <div><h4 className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-[0.06em] mb-1">Treatment</h4><Badge variant="outline" className="capitalize">{selectedRisk.treatment}</Badge></div>}
            {selectedRisk.treatmentPlan && <div><h4 className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-[0.06em] mb-1">Treatment Plan</h4><p className="text-sm text-[var(--text-secondary)]">{selectedRisk.treatmentPlan}</p></div>}
            {selectedRisk.mitigatingActions.length > 0 && (
              <div>
                <h4 className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-[0.06em] mb-2">Mitigating Actions</h4>
                <div className="space-y-2">
                  {selectedRisk.mitigatingActions.map((action) => (
                    <div key={action.id} className="p-3 rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                      <p className="text-sm text-[var(--text-primary)]">{action.description}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-[var(--text-tertiary)]"><span>Assigned: {personMap[action.assigneeId] ?? "Unknown"}</span><span>Due: {format(new Date(action.dueDate), "MMM d, yyyy")}</span><Badge variant={action.status === "done" ? "success" : action.status === "in_progress" ? "info" : "default"}>{action.status}</Badge></div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </Drawer>
    </div>
  );
}
