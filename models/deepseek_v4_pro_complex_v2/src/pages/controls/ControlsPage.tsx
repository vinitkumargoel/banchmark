// file: src/pages/controls/ControlsPage.tsx
import { useState, useMemo, useCallback, useEffect, useRef, Suspense, lazy } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Plus, List, LayoutGrid } from "lucide-react";
import type { Control } from "../../types";
import { useEntitiesStore } from "../../stores/useEntitiesStore";
import { useUiStore } from "../../stores/useUiStore";
import { useUrlState } from "../../hooks/useUrlState";
import { useDebounce } from "../../hooks/useDebounce";
import { Button } from "../../components/ui/Button";
import { FilterBar } from "../../components/ui/FilterBar";
import { SavedViewsTabs } from "../../components/ui/SavedViewsTabs";
import { DataTable } from "../../components/ui/DataTable";
import { Kanban } from "../../components/ui/Kanban";
import { Dialog } from "../../components/ui/Dialog";
import { useToast } from "../../components/ui/Toast";
import { EmptyState } from "../../components/ui/EmptyState";
import { ControlDrawer } from "../../components/grc/ControlDrawer";
import { seedSavedViews } from "../../data/savedViews";
import { useControlsColumns, useControlsKanban } from "./ControlsConfig";

const NewControlModal = lazy(() => import("./NewControlModal"));

const defaultViews = [
  { id: "all", name: "All", page: "controls" as const, filters: {} },
  { id: "my", name: "My controls", page: "controls" as const, filters: { owner: "P-00001" } },
  { id: "failing", name: "Failing", page: "controls" as const, filters: { status: "failing" } },
  { id: "no_evidence", name: "No evidence", page: "controls" as const, filters: {} },
  ...seedSavedViews.filter((v) => v.page === "controls"),
];

export default function ControlsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { getParam, setParam, setParams } = useUrlState();
  const { addToast } = useToast();

  const controls = useEntitiesStore((s) => s.controls);
  const evidence = useEntitiesStore((s) => s.evidence);
  const people = useEntitiesStore((s) => s.people);
  const updateControlStatus = useEntitiesStore((s) => s.updateControlStatus);
  const bulkUpdateControls = useEntitiesStore((s) => s.bulkUpdateControls);

  const savedViews = useUiStore((s) => s.savedViews);
  const addSavedView = useUiStore((s) => s.addSavedView);

  const searchParam = getParam("q");
  const viewMode = getParam("view") || "table";
  const activeViewId = getParam("v") || "all";
  const sortField = getParam("sort") || "name";
  const sortDir = (getParam("dir") || "asc") as "asc" | "desc";
  const statusFilter = getParam("status");
  const ownerFilter = getParam("owner");
  const frameworkFilter = getParam("fw");

  const [search, setSearch] = useState(searchParam);
  const debouncedSearch = useDebounce(search, 150);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [lastClickedIndex, setLastClickedIndex] = useState<number>();
  const [showBulkDialog, setShowBulkDialog] = useState(false);
  const [bulkAction, setBulkAction] = useState<"reassign" | "review" | "archive" | null>(null);
  const [openDrawerId, setOpenDrawerId] = useState<string | null>(null);

  const drawerControl = controls.find((c) => c.id === openDrawerId) ?? null;
  const allViews = [...defaultViews, ...savedViews.filter((v) => v.page === "controls")];
  const columns = useControlsColumns((id) => setOpenDrawerId(id));

  const lastSynced = useRef(searchParam);
  useEffect(() => { if (debouncedSearch !== lastSynced.current) { lastSynced.current = debouncedSearch; setParam("q", debouncedSearch); } }, [debouncedSearch, setParam]);

  const filtered = useMemo(() => {
    let result = [...controls];
    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase();
      result = result.filter((c) => c.name.toLowerCase().includes(q) || c.id.toLowerCase().includes(q) || c.description.toLowerCase().includes(q));
    }
    if (activeViewId === "my") result = result.filter((c) => c.ownerId === "P-00001");
    else if (activeViewId === "failing") result = result.filter((c) => c.status === "failing");
    else if (activeViewId === "no_evidence") result = result.filter((c) => !evidence.some((e) => e.controlIds.includes(c.id)));
    if (statusFilter) result = result.filter((c) => (statusFilter.split(",")).includes(c.status));
    if (ownerFilter) result = result.filter((c) => ownerFilter.split(",").includes(c.ownerId));
    if (frameworkFilter) result = result.filter((c) => c.frameworkRequirements.some((fr) => frameworkFilter.split(",").includes(fr.frameworkKey)));
    result.sort((a, b) => {
      const dir = sortDir === "asc" ? 1 : -1;
      const av = sortField === "name" ? a.name : sortField === "id" ? a.id : sortField === "status" ? a.status : a.nextReview;
      const bv = sortField === "name" ? b.name : sortField === "id" ? b.id : sortField === "status" ? b.status : b.nextReview;
      return av < bv ? -dir : av > bv ? dir : 0;
    });
    return result;
  }, [controls, evidence, debouncedSearch, activeViewId, statusFilter, ownerFilter, frameworkFilter, sortField, sortDir]);

  const handleSort = useCallback((field: string) => {
    if (sortField === field) setParam("dir", sortDir === "asc" ? "desc" : "asc");
    else setParams({ sort: field, dir: "asc" });
  }, [sortField, sortDir, setParam, setParams]);

  const kanbanCols = useControlsKanban(filtered);
  const filterChips = [
    ...(statusFilter ? [{ key: "status", label: "Status", value: statusFilter }] : []),
    ...(ownerFilter ? [{ key: "owner", label: "Owner", value: people.find((p) => p.id === ownerFilter)?.name ?? ownerFilter }] : []),
    ...(frameworkFilter ? [{ key: "fw", label: "Framework", value: frameworkFilter }] : []),
  ];

  const bgLocation = location.state?.backgroundLocation as Location | undefined;

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-[24px] font-semibold text-text-primary">Controls</h1>
        <div className="flex items-center gap-2">
          <Button size="sm" variant={viewMode === "table" ? "secondary" : "ghost"} onClick={() => setParam("view", "table")}><List className="h-4 w-4" /></Button>
          <Button size="sm" variant={viewMode === "board" ? "secondary" : "ghost"} onClick={() => setParam("view", "board")}><LayoutGrid className="h-4 w-4" /></Button>
          <Button size="sm" onClick={() => navigate("/app/controls/new", { state: { backgroundLocation: location } })}><Plus className="h-4 w-4" /> New Control</Button>
        </div>
      </div>

      <SavedViewsTabs views={allViews} activeViewId={activeViewId} onSelectView={(id) => setParam("v", id)}
        onSaveCurrent={() => {
          addSavedView({ id: `SV-${Date.now()}`, name: `View ${savedViews.length + 1}`, page: "controls", filters: { q: debouncedSearch, status: statusFilter, owner: ownerFilter, fw: frameworkFilter }, sort: { field: sortField, direction: sortDir } });
          addToast("View saved", "success");
        }}
        className="mb-3"
      />

      <FilterBar searchValue={search} onSearchChange={setSearch} searchPlaceholder="Search controls…" chips={filterChips} onRemoveChip={(key) => setParam(key, "")} className="mb-3" />

      {filtered.length === 0 ? (
        <EmptyState title="No controls found" description="Try adjusting your search or filters." />
      ) : viewMode === "board" ? (
        <Kanban columns={kanbanCols} keyExtractor={(c) => c.id}
          renderCard={(c) => (
            <div className="p-3 cursor-pointer" onClick={() => setOpenDrawerId(c.id)}>
              <div className="text-[12px] font-medium text-text-primary mono">{c.id}</div>
              <div className="text-[13px] text-text-secondary mt-0.5">{c.name}</div>
              <div className="flex items-center gap-1 mt-1">
                <span className={`inline-block h-1.5 w-1.5 rounded-full ${c.status === "failing" ? "bg-[var(--danger-fg)]" : c.status === "implemented" ? "bg-[var(--success-fg)]" : "bg-[var(--info-fg)]"}`} />
                <span className="text-[11px] text-text-tertiary capitalize">{c.status.replace(/_/g, " ")}</span>
              </div>
            </div>
          )}
          onDragEnd={(itemId, _src, targetCol) => updateControlStatus(itemId, targetCol as Control["status"], "P-00001")}
        />
      ) : (
        <DataTable columns={columns} data={filtered} keyExtractor={(c) => c.id} selectedIds={selectedIds} onSelectionChange={setSelectedIds} sortField={sortField} sortDir={sortDir} onSort={handleSort} lastClickedIndex={lastClickedIndex} onLastClickedIndexChange={setLastClickedIndex} />
      )}

      {selectedIds.size > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-30 flex items-center justify-between bg-bg-surface border-t border-border px-4 py-2">
          <span className="text-[13px] text-text-secondary">{selectedIds.size} selected</span>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="secondary" onClick={() => { setBulkAction("reassign"); setShowBulkDialog(true); }}>Reassign owner</Button>
            <Button size="sm" variant="secondary" onClick={() => { setBulkAction("review"); setShowBulkDialog(true); }}>Mark needs review</Button>
            <Button size="sm" variant="danger" onClick={() => { setBulkAction("archive"); setShowBulkDialog(true); }}>Archive</Button>
          </div>
        </div>
      )}

      <Dialog open={showBulkDialog} onClose={() => setShowBulkDialog(false)} title="Confirm bulk action" size="sm">
        <p className="text-[13px] text-text-secondary mb-4">Are you sure you want to {bulkAction === "reassign" ? "reassign" : bulkAction === "review" ? "mark as needs review" : "archive"} {selectedIds.size} controls?</p>
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" onClick={() => setShowBulkDialog(false)}>Cancel</Button>
          <Button size="sm" variant={bulkAction === "archive" ? "danger" : "primary"} onClick={() => {
            const update: Partial<Control> = {};
            if (bulkAction === "review") update.status = "needs_review";
            bulkUpdateControls([...selectedIds], update, "P-00001");
            addToast(`${selectedIds.size} controls ${bulkAction === "reassign" ? "reassigned" : bulkAction === "review" ? "marked for review" : "archived"}`, "success");
            setSelectedIds(new Set()); setShowBulkDialog(false);
          }}>Confirm</Button>
        </div>
      </Dialog>

      {bgLocation && (
        <Dialog open onClose={() => navigate(-1)} title="New Control" size="lg">
          <Suspense fallback={<div className="p-4 text-[13px] text-text-tertiary">Loading form…</div>}><NewControlModal onClose={() => navigate(-1)} /></Suspense>
        </Dialog>
      )}
      {!bgLocation && location.pathname === "/app/controls/new" && (
        <Dialog open onClose={() => navigate("/app/controls")} title="New Control" size="lg">
          <Suspense fallback={<div className="p-4 text-[13px] text-text-tertiary">Loading form…</div>}><NewControlModal onClose={() => navigate("/app/controls")} /></Suspense>
        </Dialog>
      )}
      {drawerControl && <ControlDrawer control={drawerControl} open={true} onClose={() => setOpenDrawerId(null)} />}
    </div>
  );
}
