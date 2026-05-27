import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { AlertOctagon, Table, List } from "lucide-react";
import { format, formatDistanceToNow } from "date-fns";
import { clsx } from "clsx";
import { useEntitiesStore } from "../../stores/entitiesStore";
import { DataTable } from "../../components/ui/DataTable";
import type { Column, SortState } from "../../components/ui/DataTable";
import { FilterBar } from "../../components/ui/FilterBar";
import { Badge } from "../../components/ui/Badge";
import { IconButton } from "../../components/ui/IconButton";
import { Select } from "../../components/ui/Select";
import { EmptyState } from "../../components/ui/EmptyState";
import { Pagination } from "../../components/ui/Pagination";
import { PEOPLE } from "../../data/people";
import { useUrlState } from "../../hooks/useUrlState";
import type { Incident, IncidentSeverity, IncidentState } from "../../types";

const PAGE_SIZE = 20;

const SEV_VARIANT: Record<IncidentSeverity, "danger" | "warning" | "info" | "default"> = {
  sev1: "danger", sev2: "warning", sev3: "info", sev4: "default",
};
const STATE_VARIANT: Record<IncidentState, "danger" | "warning" | "info" | "success" | "default"> = {
  open: "danger", investigating: "warning", mitigated: "info", resolved: "success", closed: "default",
};
const SEV_OPTIONS = [
  { value: "", label: "All severities" },
  { value: "sev1", label: "SEV-1 Critical" },
  { value: "sev2", label: "SEV-2 High" },
  { value: "sev3", label: "SEV-3 Medium" },
  { value: "sev4", label: "SEV-4 Low" },
];
const STATE_OPTIONS = [
  { value: "", label: "All states" },
  { value: "open", label: "Open" },
  { value: "investigating", label: "Investigating" },
  { value: "mitigated", label: "Mitigated" },
  { value: "resolved", label: "Resolved" },
  { value: "closed", label: "Closed" },
];

export default function IncidentsPage() {
  const { incidents } = useEntitiesStore();
  const navigate = useNavigate();
  const [urlState, setUrlState] = useUrlState({
    search: "", sev: "", state: "", view: "table", sort: "detectedAt", dir: "desc", page: "1",
  });

  const sort: SortState = { column: urlState.sort ?? "detectedAt", direction: (urlState.dir as "asc" | "desc") ?? "desc" };

  const filtered = useMemo(() => {
    let result = [...incidents];
    const q = (urlState.search ?? "").toLowerCase();
    if (q) result = result.filter((i) => i.title.toLowerCase().includes(q) || i.id.toLowerCase().includes(q));
    if (urlState.sev) result = result.filter((i) => i.severity === urlState.sev);
    if (urlState.state) result = result.filter((i) => i.state === urlState.state);
    result.sort((a, b) => {
      let aVal: string = a.detectedAt;
      let bVal: string = b.detectedAt;
      if (sort.column === "title") { aVal = a.title; bVal = b.title; }
      if (sort.column === "severity") { aVal = a.severity; bVal = b.severity; }
      if (sort.column === "state") { aVal = a.state; bVal = b.state; }
      const cmp = aVal.localeCompare(bVal);
      return sort.direction === "asc" ? cmp : -cmp;
    });
    return result;
  }, [incidents, urlState, sort.column, sort.direction]);

  const page = parseInt(urlState.page ?? "1") || 1;
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const columns: Column<Incident>[] = [
    { id: "id", header: "ID", width: "90px", cell: (r) => <span className="font-mono text-xs text-[var(--text-tertiary)]">{r.id}</span> },
    {
      id: "title", header: "Title", sortable: true,
      cell: (r) => (
        <span className="text-sm font-medium text-[var(--text-primary)] max-w-[300px] truncate block">{r.title}</span>
      ),
    },
    {
      id: "severity", header: "Severity", sortable: true,
      cell: (r) => <Badge variant={SEV_VARIANT[r.severity]}>{r.severity.toUpperCase()}</Badge>,
    },
    {
      id: "state", header: "State", sortable: true,
      cell: (r) => <Badge variant={STATE_VARIANT[r.state]}>{r.state}</Badge>,
    },
    {
      id: "commander", header: "Commander",
      cell: (r) => {
        const p = PEOPLE.find((x) => x.id === r.incidentCommanderId);
        return <span className="text-sm text-[var(--text-secondary)]">{p?.name ?? "—"}</span>;
      },
    },
    {
      id: "detectedAt", header: "Detected", sortable: true,
      cell: (r) => <span className="text-xs text-[var(--text-tertiary)]">{format(new Date(r.detectedAt), "MMM d, yyyy")}</span>,
    },
    {
      id: "duration", header: "Duration",
      cell: (r) => (
        <span className="text-xs text-[var(--text-tertiary)]">
          {r.resolvedAt
            ? `${Math.ceil((new Date(r.resolvedAt).getTime() - new Date(r.detectedAt).getTime()) / 3600000)}h`
            : `${formatDistanceToNow(new Date(r.detectedAt))} (ongoing)`}
        </span>
      ),
    },
  ];

  const openCount = incidents.filter((i) => i.state === "open" || i.state === "investigating").length;

  return (
    <div className="flex flex-col h-full">
      <div className="px-6 py-4 border-b border-[var(--border-subtle)] flex items-start justify-between gap-4">
        <div>
          <h1 className="text-lg font-semibold text-[var(--text-primary)]">Incidents</h1>
          <p className="text-sm text-[var(--text-tertiary)]">
            {filtered.length} incidents
            {openCount > 0 && <span className="ml-2 text-[var(--danger-fg)] font-medium">{openCount} active</span>}
          </p>
        </div>
      </div>

      <div className="px-6 py-3 border-b border-[var(--border-subtle)]">
        <FilterBar
          search={urlState.search ?? ""}
          onSearchChange={(v) => setUrlState({ search: v, page: "1" })}
          placeholder="Search incidents..."
          filters={
            <div className="flex items-center gap-2">
              <Select options={SEV_OPTIONS} value={urlState.sev ?? ""} onChange={(e) => setUrlState({ sev: e.target.value, page: "1" })} />
              <Select options={STATE_OPTIONS} value={urlState.state ?? ""} onChange={(e) => setUrlState({ state: e.target.value, page: "1" })} />
            </div>
          }
          viewToggle={
            <div className="flex items-center gap-1 border border-[var(--border)] rounded-[6px] p-0.5">
              <IconButton aria-label="Table view" size="sm" active={urlState.view === "table"} onClick={() => setUrlState({ view: "table" })}>
                <Table size={14} />
              </IconButton>
              <IconButton aria-label="Timeline view" size="sm" active={urlState.view === "timeline"} onClick={() => setUrlState({ view: "timeline" })}>
                <List size={14} />
              </IconButton>
            </div>
          }
        />
      </div>

      {urlState.view === "timeline" ? (
        <div className="flex-1 overflow-y-auto p-6">
          <div className="relative">
            <div className="absolute left-[68px] top-0 bottom-0 w-px bg-[var(--border)]" />
            <div className="space-y-4">
              {filtered.map((inc) => (
                <div key={inc.id} className="flex items-start gap-4">
                  <div className="w-16 text-right shrink-0">
                    <span className="text-[10px] text-[var(--text-tertiary)]">{format(new Date(inc.detectedAt), "MMM d")}</span>
                  </div>
                  <div className={clsx(
                    "w-3 h-3 rounded-full border-2 border-[var(--bg-app)] mt-1 shrink-0 z-10",
                    inc.severity === "sev1" ? "bg-[var(--danger-fg)]" :
                    inc.severity === "sev2" ? "bg-[var(--warning-fg)]" :
                    inc.severity === "sev3" ? "bg-[var(--accent)]" : "bg-[var(--text-tertiary)]"
                  )} />
                  <button
                    onClick={() => navigate(`/app/incidents/${inc.id}`)}
                    className="flex-1 text-left rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface)] px-3 py-2 hover:border-[var(--border-strong)] transition-colors"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-[10px] text-[var(--text-tertiary)]">{inc.id}</span>
                      <Badge variant={SEV_VARIANT[inc.severity]}>{inc.severity.toUpperCase()}</Badge>
                      <Badge variant={STATE_VARIANT[inc.state]}>{inc.state}</Badge>
                    </div>
                    <p className="text-sm font-medium text-[var(--text-primary)]">{inc.title}</p>
                    <p className="text-xs text-[var(--text-tertiary)] mt-0.5">{inc.affectedSystems.join(" · ")}</p>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="flex-1 overflow-auto">
            <DataTable
              columns={columns}
              rows={paged}
              sort={sort}
              onSort={(col, dir) => setUrlState({ sort: col, dir, page: "1" })}
              onRowClick={(row) => navigate(`/app/incidents/${row.id}`)}
              emptyState={<EmptyState icon={AlertOctagon} headline="No incidents found" />}
            />
          </div>
          <div className="px-6 py-3 border-t border-[var(--border-subtle)]">
            <Pagination page={page} pageSize={PAGE_SIZE} total={filtered.length} onChange={(p) => setUrlState({ page: String(p) })} />
          </div>
        </>
      )}
    </div>
  );
}
