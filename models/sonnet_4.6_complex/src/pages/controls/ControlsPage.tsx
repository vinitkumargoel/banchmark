import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, LayoutGrid, Table, ShieldCheck } from "lucide-react";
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
import { Pagination } from "../../components/ui/Pagination";
import { EmptyState } from "../../components/ui/EmptyState";
import { ControlStatusBadge } from "../../components/grc/ControlStatusBadge";
import { FrameworkChipStack } from "../../components/grc/FrameworkChip";
import { ControlDetailDrawer } from "./ControlDetailDrawer";
import type { Control, FrameworkKey } from "../../types";
import { useUrlState } from "../../hooks/useUrlState";
import { Avatar } from "../../components/ui/Avatar";

const PAGE_SIZE = 25;

const STATUS_OPTIONS = [
  { value: "", label: "All statuses" },
  { value: "not_started", label: "Not Started" },
  { value: "in_progress", label: "In Progress" },
  { value: "implemented", label: "Implemented" },
  { value: "needs_review", label: "Needs Review" },
  { value: "failing", label: "Failing" },
];

const FRAMEWORK_OPTIONS = [
  { value: "", label: "All frameworks" },
  { value: "soc2", label: "SOC 2" },
  { value: "iso27001", label: "ISO 27001" },
  { value: "hipaa", label: "HIPAA" },
  { value: "gdpr", label: "GDPR" },
  { value: "pci_dss", label: "PCI DSS" },
];

export default function ControlsPage() {
  const { controls } = useEntitiesStore();
  const navigate = useNavigate();

  const [urlState, setUrlState] = useUrlState({
    search: "", status: "", framework: "", owner: "", view: "table",
    sort: "id", dir: "asc", page: "1",
  });

  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [drawerControlId, setDrawerControlId] = useState<string | null>(null);

  const sort: SortState = { column: urlState.sort ?? "id", direction: (urlState.dir as "asc" | "desc") ?? "asc" };

  const filtered = useMemo(() => {
    let result = [...controls];

    const q = (urlState.search ?? "").toLowerCase();
    if (q) {
      result = result.filter((c) =>
        c.name.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
      );
    }
    if (urlState.status) result = result.filter((c) => c.status === urlState.status);
    if (urlState.framework) result = result.filter((c) => c.frameworks.includes(urlState.framework as FrameworkKey));
    if (urlState.owner) result = result.filter((c) => c.ownerId === urlState.owner);

    result.sort((a, b) => {
      let aVal: string | number = a.id;
      let bVal: string | number = b.id;
      switch (sort.column) {
        case "name": aVal = a.name; bVal = b.name; break;
        case "status": aVal = a.status; bVal = b.status; break;
        case "evidence": aVal = a.evidenceCount; bVal = b.evidenceCount; break;
        case "lastReview": aVal = a.lastReviewedAt ?? ""; bVal = b.lastReviewedAt ?? ""; break;
      }
      const cmp = String(aVal).localeCompare(String(bVal));
      return sort.direction === "asc" ? cmp : -cmp;
    });

    return result;
  }, [controls, urlState, sort.column, sort.direction]);

  const page = parseInt(urlState.page ?? "1") || 1;
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const columns: Column<Control>[] = [
    {
      id: "id",
      header: "ID",
      sortable: true,
      width: "100px",
      cell: (row) => (
        <span className="font-mono text-xs text-[var(--text-tertiary)]">{row.id}</span>
      ),
    },
    {
      id: "name",
      header: "Name",
      sortable: true,
      cell: (row) => (
        <button
          onClick={(e) => { e.stopPropagation(); setDrawerControlId(row.id); }}
          className="text-left font-medium text-[var(--text-primary)] hover:text-[var(--link)] transition-colors max-w-[280px] truncate block"
        >
          {row.name}
        </button>
      ),
    },
    {
      id: "frameworks",
      header: "Frameworks",
      cell: (row) => <FrameworkChipStack frameworks={row.frameworks} max={2} />,
    },
    {
      id: "status",
      header: "Status",
      sortable: true,
      cell: (row) => <ControlStatusBadge status={row.status} />,
    },
    {
      id: "owner",
      header: "Owner",
      cell: (row) => {
        const person = PEOPLE.find((p) => p.id === row.ownerId);
        return person ? (
          <div className="flex items-center gap-1.5">
            <Avatar name={person.name} initials={person.avatarInitials} size="xs" />
            <span className="text-xs text-[var(--text-secondary)] truncate max-w-[100px]">{person.name}</span>
          </div>
        ) : null;
      },
    },
    {
      id: "evidence",
      header: "Evidence",
      sortable: true,
      cell: (row) => (
        <span className={clsx("text-sm", row.evidenceCount === 0 ? "text-[var(--danger-fg)]" : "text-[var(--text-secondary)]")}>
          {row.evidenceCount}
        </span>
      ),
    },
    {
      id: "lastReview",
      header: "Last Reviewed",
      sortable: true,
      cell: (row) => (
        <span className="text-sm text-[var(--text-tertiary)]">
          {row.lastReviewedAt ? format(new Date(row.lastReviewedAt), "MMM d, yyyy") : "Never"}
        </span>
      ),
    },
    {
      id: "nextReview",
      header: "Next Review",
      cell: (row) => (
        <span className={clsx(
          "text-sm",
          !row.nextReviewAt ? "text-[var(--text-tertiary)]" :
          new Date(row.nextReviewAt) < new Date() ? "text-[var(--danger-fg)]" :
          "text-[var(--text-secondary)]"
        )}>
          {row.nextReviewAt ? format(new Date(row.nextReviewAt), "MMM d, yyyy") : "—"}
        </span>
      ),
    },
  ];

  const ownerOptions = [
    { value: "", label: "All owners" },
    ...PEOPLE.map((p) => ({ value: p.id, label: p.name })),
  ];

  const activeFilters = [
    ...(urlState.status ? [{ id: "status", label: "Status", value: STATUS_OPTIONS.find((o) => o.value === urlState.status)?.label ?? urlState.status, onRemove: () => setUrlState({ status: "" }) }] : []),
    ...(urlState.framework ? [{ id: "framework", label: "Framework", value: FRAMEWORK_OPTIONS.find((o) => o.value === urlState.framework)?.label ?? urlState.framework, onRemove: () => setUrlState({ framework: "" }) }] : []),
    ...(urlState.owner ? [{ id: "owner", label: "Owner", value: PEOPLE.find((p) => p.id === urlState.owner)?.name ?? urlState.owner, onRemove: () => setUrlState({ owner: "" }) }] : []),
  ];

  const drawerControl = drawerControlId ? controls.find((c) => c.id === drawerControlId) : null;

  return (
    <div className="flex flex-col h-full">
      <div className="px-6 py-4 border-b border-[var(--border-subtle)] flex items-start justify-between gap-4">
        <div>
          <h1 className="text-lg font-semibold text-[var(--text-primary)]">Controls</h1>
          <p className="text-sm text-[var(--text-tertiary)]">{filtered.length} controls</p>
        </div>
        <Button onClick={() => navigate("/app/controls/new")}>
          <Plus size={14} />
          New control
        </Button>
      </div>

      <div className="px-6 py-3 border-b border-[var(--border-subtle)]">
        <FilterBar
          search={urlState.search ?? ""}
          onSearchChange={(v) => setUrlState({ search: v, page: "1" })}
          placeholder="Search controls..."
          activeFilters={activeFilters}
          filters={
            <div className="flex items-center gap-2 flex-wrap">
              <Select
                options={STATUS_OPTIONS}
                value={urlState.status ?? ""}
                onChange={(e) => setUrlState({ status: e.target.value, page: "1" })}
              />
              <Select
                options={FRAMEWORK_OPTIONS}
                value={urlState.framework ?? ""}
                onChange={(e) => setUrlState({ framework: e.target.value, page: "1" })}
              />
              <Select
                options={ownerOptions}
                value={urlState.owner ?? ""}
                onChange={(e) => setUrlState({ owner: e.target.value, page: "1" })}
              />
            </div>
          }
          viewToggle={
            <div className="flex items-center gap-1 border border-[var(--border)] rounded-[6px] p-0.5">
              <IconButton
                aria-label="Table view"
                size="sm"
                active={urlState.view === "table"}
                onClick={() => setUrlState({ view: "table" })}
              >
                <Table size={14} />
              </IconButton>
              <IconButton
                aria-label="Board view"
                size="sm"
                active={urlState.view === "board"}
                onClick={() => setUrlState({ view: "board" })}
              >
                <LayoutGrid size={14} />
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
          selectedIds={selectedIds}
          onSelectChange={setSelectedIds}
          onRowClick={(row) => setDrawerControlId(row.id)}
          emptyState={
            <EmptyState
              icon={ShieldCheck}
              headline="No controls found"
              copy="Try adjusting your filters or search query."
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

      {drawerControl && (
        <ControlDetailDrawer
          control={drawerControl}
          open={!!drawerControlId}
          onClose={() => setDrawerControlId(null)}
        />
      )}
    </div>
  );
}
