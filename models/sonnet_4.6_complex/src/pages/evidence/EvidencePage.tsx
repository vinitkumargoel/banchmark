import { useMemo } from "react";
import { format } from "date-fns";
import { FileCheck, Calendar, Table } from "lucide-react";
import { clsx } from "clsx";
import { useEntitiesStore } from "../../stores/entitiesStore";
import { CONTROLS } from "../../data/controls";
import { PEOPLE } from "../../data/people";
import { DataTable } from "../../components/ui/DataTable";
import type { Column, SortState } from "../../components/ui/DataTable";
import { FilterBar } from "../../components/ui/FilterBar";
import { IconButton } from "../../components/ui/IconButton";
import { Select } from "../../components/ui/Select";
import { Badge } from "../../components/ui/Badge";
import { Pagination } from "../../components/ui/Pagination";
import { EmptyState } from "../../components/ui/EmptyState";
import type { Evidence } from "../../types";
import { useUrlState } from "../../hooks/useUrlState";

const PAGE_SIZE = 25;

const STATUS_VARIANT = {
  current: "success" as const,
  expiring_soon: "warning" as const,
  expired: "danger" as const,
  missing: "default" as const,
};

const TYPE_OPTIONS = [
  { value: "", label: "All types" },
  { value: "screenshot", label: "Screenshot" },
  { value: "configuration_export", label: "Config Export" },
  { value: "policy_doc", label: "Policy Doc" },
  { value: "log_sample", label: "Log Sample" },
  { value: "attestation", label: "Attestation" },
  { value: "report", label: "Report" },
  { value: "ticket", label: "Ticket" },
];

const STATUS_OPTIONS = [
  { value: "", label: "All statuses" },
  { value: "current", label: "Current" },
  { value: "expiring_soon", label: "Expiring Soon" },
  { value: "expired", label: "Expired" },
  { value: "missing", label: "Missing" },
];

export default function EvidencePage() {
  const { evidence } = useEntitiesStore();

  const [urlState, setUrlState] = useUrlState({
    search: "", status: "", type: "", view: "table", sort: "collectedAt", dir: "desc", page: "1",
  });

  const sort: SortState = { column: urlState.sort ?? "collectedAt", direction: (urlState.dir as "asc" | "desc") ?? "desc" };

  const filtered = useMemo(() => {
    let result = [...evidence];
    const q = (urlState.search ?? "").toLowerCase();
    if (q) result = result.filter((e) => e.name.toLowerCase().includes(q) || e.id.toLowerCase().includes(q));
    if (urlState.status) result = result.filter((e) => e.status === urlState.status);
    if (urlState.type) result = result.filter((e) => e.type === urlState.type);

    result.sort((a, b) => {
      let aVal: string | number = a.collectedAt;
      let bVal: string | number = b.collectedAt;
      switch (sort.column) {
        case "name": aVal = a.name; bVal = b.name; break;
        case "type": aVal = a.type; bVal = b.type; break;
        case "status": aVal = a.status; bVal = b.status; break;
        case "expiresAt": aVal = a.expiresAt ?? ""; bVal = b.expiresAt ?? ""; break;
      }
      const cmp = String(aVal).localeCompare(String(bVal));
      return sort.direction === "asc" ? cmp : -cmp;
    });

    return result;
  }, [evidence, urlState, sort.column, sort.direction]);

  const page = parseInt(urlState.page ?? "1") || 1;
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const columns: Column<Evidence>[] = [
    {
      id: "name",
      header: "Name",
      sortable: true,
      cell: (row) => (
        <div className="max-w-[260px]">
          <p className="font-medium text-[var(--text-primary)] truncate">{row.name}</p>
          <p className="font-mono text-[10px] text-[var(--text-tertiary)]">{row.id}</p>
        </div>
      ),
    },
    {
      id: "type",
      header: "Type",
      sortable: true,
      cell: (row) => (
        <span className="text-xs text-[var(--text-secondary)]">
          {row.type.replace(/_/g, " ")}
        </span>
      ),
    },
    {
      id: "status",
      header: "Status",
      sortable: true,
      cell: (row) => (
        <Badge variant={STATUS_VARIANT[row.status]}>
          {row.status.replace(/_/g, " ")}
        </Badge>
      ),
    },
    {
      id: "controls",
      header: "Controls",
      cell: (row) => (
        <div className="flex flex-wrap gap-1 max-w-[160px]">
          {row.controlIds.slice(0, 2).map((id) => {
            const ctrl = CONTROLS.find((c) => c.id === id);
            return ctrl ? (
              <span key={id} className="font-mono text-[10px] text-[var(--text-tertiary)] bg-[var(--bg-surface-2)] px-1.5 py-px rounded border border-[var(--border)]">
                {id}
              </span>
            ) : null;
          })}
          {row.controlIds.length > 2 && (
            <span className="text-[10px] text-[var(--text-tertiary)]">+{row.controlIds.length - 2}</span>
          )}
        </div>
      ),
    },
    {
      id: "collectedAt",
      header: "Collected",
      sortable: true,
      cell: (row) => (
        <span className="text-sm text-[var(--text-tertiary)]">
          {format(new Date(row.collectedAt), "MMM d, yyyy")}
        </span>
      ),
    },
    {
      id: "expiresAt",
      header: "Expires",
      sortable: true,
      cell: (row) => (
        <span className={clsx(
          "text-sm",
          !row.expiresAt ? "text-[var(--text-tertiary)]" :
          new Date(row.expiresAt) < new Date() ? "text-[var(--danger-fg)]" :
          row.status === "expiring_soon" ? "text-[var(--warning-fg)]" :
          "text-[var(--text-secondary)]"
        )}>
          {row.expiresAt ? format(new Date(row.expiresAt), "MMM d, yyyy") : "—"}
        </span>
      ),
    },
    {
      id: "uploadedBy",
      header: "Uploaded By",
      cell: (row) => {
        const person = PEOPLE.find((p) => p.id === row.uploadedById);
        return <span className="text-sm text-[var(--text-tertiary)]">{person?.name ?? "—"}</span>;
      },
    },
  ];

  const activeFilters = [
    ...(urlState.status ? [{ id: "status", label: "Status", value: STATUS_OPTIONS.find((o) => o.value === urlState.status)?.label ?? urlState.status, onRemove: () => setUrlState({ status: "" }) }] : []),
    ...(urlState.type ? [{ id: "type", label: "Type", value: TYPE_OPTIONS.find((o) => o.value === urlState.type)?.label ?? urlState.type, onRemove: () => setUrlState({ type: "" }) }] : []),
  ];

  const expiringCount = evidence.filter((e) => e.status === "expiring_soon").length;

  return (
    <div className="flex flex-col h-full">
      <div className="px-6 py-4 border-b border-[var(--border-subtle)]">
        <h1 className="text-lg font-semibold text-[var(--text-primary)]">Evidence</h1>
        <p className="text-sm text-[var(--text-tertiary)]">
          {filtered.length} items
          {expiringCount > 0 && (
            <span className="ml-2 text-[var(--warning-fg)]">· {expiringCount} expiring within 30 days</span>
          )}
        </p>
      </div>

      <div className="px-6 py-3 border-b border-[var(--border-subtle)]">
        <FilterBar
          search={urlState.search ?? ""}
          onSearchChange={(v) => setUrlState({ search: v, page: "1" })}
          placeholder="Search evidence..."
          activeFilters={activeFilters}
          filters={
            <div className="flex items-center gap-2">
              <Select
                options={STATUS_OPTIONS}
                value={urlState.status ?? ""}
                onChange={(e) => setUrlState({ status: e.target.value, page: "1" })}
              />
              <Select
                options={TYPE_OPTIONS}
                value={urlState.type ?? ""}
                onChange={(e) => setUrlState({ type: e.target.value, page: "1" })}
              />
            </div>
          }
          viewToggle={
            <div className="flex items-center gap-1 border border-[var(--border)] rounded-[6px] p-0.5">
              <IconButton aria-label="Table view" size="sm" active={urlState.view === "table"} onClick={() => setUrlState({ view: "table" })}>
                <Table size={14} />
              </IconButton>
              <IconButton aria-label="Calendar view" size="sm" active={urlState.view === "calendar"} onClick={() => setUrlState({ view: "calendar" })}>
                <Calendar size={14} />
              </IconButton>
            </div>
          }
        />
      </div>

      <div className="flex-1 overflow-auto">
        <DataTable
          columns={columns}
          rows={paged}
          sort={sort}
          onSort={(col, dir) => setUrlState({ sort: col, dir, page: "1" })}
          emptyState={
            <EmptyState
              icon={FileCheck}
              headline="No evidence found"
              copy="Adjust your filters or add evidence to controls."
            />
          }
        />
      </div>

      <div className="px-6 py-3 border-t border-[var(--border-subtle)]">
        <Pagination
          page={page}
          pageSize={PAGE_SIZE}
          total={filtered.length}
          onChange={(p) => setUrlState({ page: String(p) })}
        />
      </div>
    </div>
  );
}
