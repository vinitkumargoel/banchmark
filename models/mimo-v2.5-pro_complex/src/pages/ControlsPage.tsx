import { useState, useMemo, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { Plus, LayoutGrid, List, FileText } from "lucide-react";
import { useEntitiesStore, useControls, usePeople } from "../stores/entities-store";
import { useUiStore } from "../stores/ui-store";
import { DataTable, type Column } from "../components/ui/DataTable";
import { FilterBar } from "../components/ui/FilterBar";
import { SavedViewsTabs } from "../components/ui/SavedViewsTabs";
import { Badge } from "../components/ui/Badge";
import { Avatar } from "../components/ui/Avatar";
import { Button } from "../components/ui/Button";
import { EmptyState } from "../components/ui/EmptyState";
import { StatusDot } from "../components/ui/StatusDot";
import { ControlDetailDrawer } from "./controls/ControlDetailDrawer";
import { ControlsKanbanView } from "./controls/ControlsKanbanView";
import { getStatusColor, type Control, type ControlStatus, type FrameworkKey } from "../types";
import { format } from "date-fns";

const statusLabels: Record<ControlStatus, string> = {
  not_started: "Not Started",
  in_progress: "In Progress",
  implemented: "Implemented",
  needs_review: "Needs Review",
  failing: "Failing",
};

const frameworkLabels: Record<FrameworkKey, string> = {
  soc2: "SOC 2",
  iso27001: "ISO 27001",
  hipaa: "HIPAA",
  gdpr: "GDPR",
  pci_dss: "PCI DSS",
};

export default function ControlsPage() {
  const controlsRecord = useControls();
  const peopleRecord = usePeople();
  const { updateControlStatus, bulkUpdateControls } = useEntitiesStore();
  const { density, savedViews, addSavedView, removeSavedView } = useUiStore();

  const controls = useMemo(() => Object.values(controlsRecord), [controlsRecord]);
  const people = useMemo(() => Object.values(peopleRecord), [peopleRecord]);

  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") ?? "";
  const viewMode = (searchParams.get("view") ?? "table") as "table" | "board";
  const activeView = searchParams.get("activeView") ?? "all";
  const statusFilter = searchParams.get("status") ?? "";
  const frameworkFilter = searchParams.get("framework") ?? "";
  const ownerFilter = searchParams.get("owner") ?? "";

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [drawerControlId, setDrawerControlId] = useState<string | null>(null);

  const personMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const p of people) map[p.id] = p.name;
    return map;
  }, [people]);

  const filteredControls = useMemo(() => {
    let result = controls;
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (c) => c.name.toLowerCase().includes(q) || c.id.toLowerCase().includes(q) || c.description.toLowerCase().includes(q)
      );
    }
    if (statusFilter) {
      const statuses = statusFilter.split(",");
      result = result.filter((c) => statuses.includes(c.status));
    }
    if (frameworkFilter) {
      const fws = frameworkFilter.split(",");
      result = result.filter((c) => c.frameworkRequirements.some((r) => fws.includes(r.frameworkKey)));
    }
    if (ownerFilter) {
      const owners = ownerFilter.split(",");
      result = result.filter((c) => owners.includes(c.ownerId));
    }
    if (activeView === "my-controls") {
      const currentUser = people.find((p) => p.isCurrentUser);
      if (currentUser) result = result.filter((c) => c.ownerId === currentUser.id);
    } else if (activeView === "failing") {
      result = result.filter((c) => c.status === "failing");
    } else if (activeView === "no-evidence") {
      result = result.filter((c) => c.evidenceIds.length === 0);
    }
    return result;
  }, [controls, search, statusFilter, frameworkFilter, ownerFilter, activeView, people]);

  const handleSearchChange = useCallback(
    (value: string) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        if (value) next.set("search", value);
        else next.delete("search");
        return next;
      }, { replace: true });
    },
    [setSearchParams]
  );

  const handleViewChange = useCallback(
    (viewId: string) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        next.set("activeView", viewId);
        return next;
      }, { replace: true });
    },
    [setSearchParams]
  );

  const handleToggleViewMode = useCallback(
    (mode: "table" | "board") => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        next.set("view", mode);
        return next;
      }, { replace: true });
    },
    [setSearchParams]
  );

  const handleBulkStatusChange = useCallback(
    (status: ControlStatus) => {
      bulkUpdateControls(selectedIds, { status });
      setSelectedIds([]);
    },
    [selectedIds, bulkUpdateControls]
  );

  const views = [
    { id: "all", name: "All" },
    { id: "my-controls", name: "My controls" },
    { id: "failing", name: "Failing" },
    { id: "no-evidence", name: "No evidence" },
    ...(savedViews["controls"] ?? []),
  ];

  const columns: Column<Control>[] = [
    {
      id: "id",
      header: "ID",
      accessor: (row) => <span className="font-mono text-xs text-[var(--text-secondary)]">{row.id}</span>,
      sortable: true,
      width: "120px",
    },
    {
      id: "name",
      header: "Name",
      accessor: (row) => <span className="font-medium text-[var(--text-primary)]">{row.name}</span>,
      sortable: true,
    },
    {
      id: "frameworks",
      header: "Frameworks",
      accessor: (row) => (
        <div className="flex flex-wrap gap-1">
          {row.frameworkRequirements.slice(0, 2).map((req) => (
            <Badge key={req.frameworkKey} variant="outline" className="text-[10px]">
              {frameworkLabels[req.frameworkKey]}
            </Badge>
          ))}
          {row.frameworkRequirements.length > 2 && (
            <Badge variant="outline" className="text-[10px]">+{row.frameworkRequirements.length - 2}</Badge>
          )}
        </div>
      ),
      width: "180px",
    },
    {
      id: "status",
      header: "Status",
      accessor: (row) => (
        <Badge variant={getStatusColor(row.status)}>
          <StatusDot color={getStatusColor(row.status)} />
          {statusLabels[row.status]}
        </Badge>
      ),
      sortable: true,
      width: "140px",
    },
    {
      id: "owner",
      header: "Owner",
      accessor: (row) => (
        <div className="flex items-center gap-2">
          <Avatar name={personMap[row.ownerId] ?? "Unknown"} size="sm" />
          <span className="text-xs text-[var(--text-secondary)] truncate">{personMap[row.ownerId] ?? "Unknown"}</span>
        </div>
      ),
      sortable: true,
      width: "160px",
    },
    {
      id: "evidence",
      header: "Evidence",
      accessor: (row) => <span className="tabular-nums text-xs text-[var(--text-secondary)]">{row.evidenceIds.length}</span>,
      sortable: true,
      width: "80px",
    },
    {
      id: "lastReviewed",
      header: "Last Reviewed",
      accessor: (row) => <span className="text-xs text-[var(--text-secondary)] tabular-nums">{format(new Date(row.lastReviewed), "MMM d, yyyy")}</span>,
      sortable: true,
      width: "120px",
    },
    {
      id: "nextReview",
      header: "Next Review",
      accessor: (row) => <span className="text-xs text-[var(--text-secondary)] tabular-nums">{format(new Date(row.nextReview), "MMM d, yyyy")}</span>,
      sortable: true,
      width: "120px",
    },
  ];

  const activeFilters = [
    statusFilter && { id: "status", label: `Status: ${statusFilter.split(",").length}`, active: true },
    frameworkFilter && { id: "framework", label: `Framework: ${frameworkFilter.split(",").length}`, active: true },
    ownerFilter && { id: "owner", label: `Owner: ${ownerFilter.split(",").length}`, active: true },
  ].filter(Boolean) as { id: string; label: string; active: boolean }[];

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-[var(--text-primary)]">Controls</h1>
        <Button icon={<Plus className="w-4 h-4" />} onClick={() => {}}>New control</Button>
      </div>

      <SavedViewsTabs
        views={views}
        activeViewId={activeView}
        onViewChange={handleViewChange}
        onSaveView={(name) => {
          addSavedView("controls", {
            id: `view-${Date.now()}`,
            name,
            filters: { search, status: statusFilter, framework: frameworkFilter, owner: ownerFilter },
          });
        }}
        onDeleteView={(viewId) => removeSavedView("controls", viewId)}
      />

      <FilterBar
        searchValue={search}
        onSearchChange={handleSearchChange}
        searchPlaceholder="Search controls…"
        filters={activeFilters}
      >
        <div className="flex items-center gap-1 ml-auto">
          <button
            onClick={() => handleToggleViewMode("table")}
            className={`p-1.5 rounded ${viewMode === "table" ? "bg-[var(--bg-surface-2)] text-[var(--text-primary)]" : "text-[var(--text-tertiary)]"}`}
            aria-label="Table view"
          >
            <List className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleToggleViewMode("board")}
            className={`p-1.5 rounded ${viewMode === "board" ? "bg-[var(--bg-surface-2)] text-[var(--text-primary)]" : "text-[var(--text-tertiary)]"}`}
            aria-label="Board view"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
        </div>
      </FilterBar>

      {viewMode === "table" ? (
        <DataTable
          columns={columns}
          data={filteredControls}
          getRowId={(row) => row.id}
          selectedIds={selectedIds}
          onSelectionChange={setSelectedIds}
          onRowClick={(row) => setDrawerControlId(row.id)}
          density={density}
          emptyState={<EmptyState icon={FileText} title="No controls found" description="Try adjusting your filters or search terms." />}
        />
      ) : (
        <ControlsKanbanView controls={filteredControls} onStatusChange={updateControlStatus} />
      )}

      {selectedIds.length > 0 && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3 px-4 py-2 bg-[var(--bg-surface)] border border-[var(--border)] rounded-[var(--radius-card)] shadow-[var(--shadow-overlay)]">
          <span className="text-sm font-medium text-[var(--text-primary)]">{selectedIds.length} selected</span>
          <Button variant="secondary" size="sm" onClick={() => handleBulkStatusChange("needs_review")}>Mark needs review</Button>
          <Button variant="ghost" size="sm" onClick={() => setSelectedIds([])}>Clear</Button>
        </div>
      )}

      <ControlDetailDrawer controlId={drawerControlId} onClose={() => setDrawerControlId(null)} />
    </div>
  );
}
