import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, LayoutGrid, Table, AlertTriangle } from "lucide-react";
import { format } from "date-fns";
import { clsx } from "clsx";
import { useEntitiesStore } from "../../stores/entitiesStore";
import { PEOPLE } from "../../data/people";
import { DataTable } from "../../components/ui/DataTable";
import type { Column, SortState } from "../../components/ui/DataTable";
import { FilterBar } from "../../components/ui/FilterBar";
import { Button } from "../../components/ui/Button";
import { IconButton } from "../../components/ui/IconButton";
import { Select } from "../../components/ui/Select";
import { Badge } from "../../components/ui/Badge";
import { Pagination } from "../../components/ui/Pagination";
import { EmptyState } from "../../components/ui/EmptyState";
import { RiskScoreBadge, SeverityDot } from "../../components/grc/RiskScoreBadge";
import { RiskDetailDrawer } from "./RiskDetailDrawer";
import { RiskHeatMap } from "../../components/charts/RiskHeatMap";
import type { Risk, RiskStatus } from "../../types";
import { RISK_STATUS_LABELS } from "../../types";
import { useUrlState } from "../../hooks/useUrlState";

const PAGE_SIZE = 20;

const SEVERITY_OPTIONS = [
  { value: "", label: "All severities" },
  { value: "critical", label: "Critical" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
];

const STATUS_OPTIONS = [
  { value: "", label: "All statuses" },
  { value: "identified", label: "Identified" },
  { value: "assessed", label: "Assessed" },
  { value: "mitigating", label: "Mitigating" },
  { value: "accepted", label: "Accepted" },
  { value: "closed", label: "Closed" },
];

const STATUS_VARIANT: Record<RiskStatus, "default" | "warning" | "info" | "success" | "danger"> = {
  identified: "default",
  assessed: "info",
  mitigating: "warning",
  accepted: "success",
  closed: "default",
};

export default function RisksPage() {
  const { risks } = useEntitiesStore();
  const navigate = useNavigate();
  const [drawerRiskId, setDrawerRiskId] = useState<string | null>(null);

  const [urlState, setUrlState] = useUrlState({
    search: "", severity: "", status: "", view: "table", sort: "riskScore", dir: "desc", page: "1",
  });

  const sort: SortState = { column: urlState.sort ?? "riskScore", direction: (urlState.dir as "asc" | "desc") ?? "desc" };

  const filtered = useMemo(() => {
    let result = [...risks];
    const q = (urlState.search ?? "").toLowerCase();
    if (q) result = result.filter((r) => r.title.toLowerCase().includes(q) || r.id.toLowerCase().includes(q));
    if (urlState.severity) result = result.filter((r) => r.severity === urlState.severity);
    if (urlState.status) result = result.filter((r) => r.status === urlState.status);

    result.sort((a, b) => {
      let aVal: string | number = a.riskScore;
      let bVal: string | number = b.riskScore;
      switch (sort.column) {
        case "title": aVal = a.title; bVal = b.title; break;
        case "severity": aVal = a.severity; bVal = b.severity; break;
        case "status": aVal = a.status; bVal = b.status; break;
        case "dueDate": aVal = a.dueDate ?? ""; bVal = b.dueDate ?? ""; break;
      }
      const cmp = String(aVal).localeCompare(String(bVal));
      return sort.direction === "asc" ? cmp : -cmp;
    });

    return result;
  }, [risks, urlState, sort.column, sort.direction]);

  const page = parseInt(urlState.page ?? "1") || 1;
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const columns: Column<Risk>[] = [
    {
      id: "id",
      header: "ID",
      width: "90px",
      cell: (row) => <span className="font-mono text-xs text-[var(--text-tertiary)]">{row.id}</span>,
    },
    {
      id: "title",
      header: "Risk",
      sortable: true,
      cell: (row) => (
        <button
          onClick={(e) => { e.stopPropagation(); setDrawerRiskId(row.id); }}
          className="text-left text-sm font-medium text-[var(--text-primary)] hover:text-[var(--link)] max-w-[260px] truncate block"
        >
          {row.title}
        </button>
      ),
    },
    {
      id: "severity",
      header: "Severity",
      sortable: true,
      cell: (row) => (
        <div className="flex items-center gap-2">
          <SeverityDot severity={row.severity} />
          <RiskScoreBadge score={row.riskScore} severity={row.severity} />
        </div>
      ),
    },
    {
      id: "status",
      header: "Status",
      sortable: true,
      cell: (row) => (
        <Badge variant={STATUS_VARIANT[row.status]}>
          {RISK_STATUS_LABELS[row.status]}
        </Badge>
      ),
    },
    {
      id: "owner",
      header: "Owner",
      cell: (row) => {
        const person = PEOPLE.find((p) => p.id === row.ownerId);
        return <span className="text-sm text-[var(--text-secondary)]">{person?.name ?? "—"}</span>;
      },
    },
    {
      id: "treatment",
      header: "Treatment",
      cell: (row) => (
        <span className="text-xs capitalize text-[var(--text-tertiary)]">{row.treatment}</span>
      ),
    },
    {
      id: "dueDate",
      header: "Due Date",
      sortable: true,
      cell: (row) => (
        <span className={clsx(
          "text-sm",
          !row.dueDate ? "text-[var(--text-tertiary)]" :
          new Date(row.dueDate) < new Date() ? "text-[var(--danger-fg)]" :
          "text-[var(--text-secondary)]"
        )}>
          {row.dueDate ? format(new Date(row.dueDate), "MMM d, yyyy") : "—"}
        </span>
      ),
    },
  ];

  const drawerRisk = drawerRiskId ? risks.find((r) => r.id === drawerRiskId) : null;

  const activeFilters = [
    ...(urlState.severity ? [{ id: "severity", label: "Severity", value: urlState.severity, onRemove: () => setUrlState({ severity: "" }) }] : []),
    ...(urlState.status ? [{ id: "status", label: "Status", value: RISK_STATUS_LABELS[urlState.status as RiskStatus] ?? urlState.status, onRemove: () => setUrlState({ status: "" }) }] : []),
  ];

  return (
    <div className="flex flex-col h-full">
      <div className="px-6 py-4 border-b border-[var(--border-subtle)] flex items-start justify-between gap-4">
        <div>
          <h1 className="text-lg font-semibold text-[var(--text-primary)]">Risks</h1>
          <p className="text-sm text-[var(--text-tertiary)]">{filtered.length} risks</p>
        </div>
        <Button onClick={() => navigate("/app/risks/new")}>
          <Plus size={14} />
          New risk
        </Button>
      </div>

      <div className="px-6 py-3 border-b border-[var(--border-subtle)]">
        <FilterBar
          search={urlState.search ?? ""}
          onSearchChange={(v) => setUrlState({ search: v, page: "1" })}
          placeholder="Search risks..."
          activeFilters={activeFilters}
          filters={
            <div className="flex items-center gap-2">
              <Select options={SEVERITY_OPTIONS} value={urlState.severity ?? ""} onChange={(e) => setUrlState({ severity: e.target.value, page: "1" })} />
              <Select options={STATUS_OPTIONS} value={urlState.status ?? ""} onChange={(e) => setUrlState({ status: e.target.value, page: "1" })} />
            </div>
          }
          viewToggle={
            <div className="flex items-center gap-1 border border-[var(--border)] rounded-[6px] p-0.5">
              <IconButton aria-label="Table view" size="sm" active={urlState.view === "table"} onClick={() => setUrlState({ view: "table" })}>
                <Table size={14} />
              </IconButton>
              <IconButton aria-label="Heat map" size="sm" active={urlState.view === "heatmap"} onClick={() => setUrlState({ view: "heatmap" })}>
                <LayoutGrid size={14} />
              </IconButton>
            </div>
          }
        />
      </div>

      {urlState.view === "heatmap" ? (
        <div className="flex-1 p-6 overflow-auto">
          <RiskHeatMap risks={filtered} onRiskClick={(r) => setDrawerRiskId(r.id)} />
        </div>
      ) : (
        <>
          <div className="flex-1 overflow-auto">
            <DataTable
              columns={columns}
              rows={paged}
              sort={sort}
              onSort={(col, dir) => setUrlState({ sort: col, dir, page: "1" })}
              onRowClick={(row) => setDrawerRiskId(row.id)}
              emptyState={
                <EmptyState
                  icon={AlertTriangle}
                  headline="No risks found"
                  copy="Adjust your filters or add a new risk."
                />
              }
            />
          </div>
          <div className="px-6 py-3 border-t border-[var(--border-subtle)]">
            <Pagination page={page} pageSize={PAGE_SIZE} total={filtered.length} onChange={(p) => setUrlState({ page: String(p) })} />
          </div>
        </>
      )}

      {drawerRisk && (
        <RiskDetailDrawer
          risk={drawerRisk}
          open={!!drawerRiskId}
          onClose={() => setDrawerRiskId(null)}
        />
      )}
    </div>
  );
}
