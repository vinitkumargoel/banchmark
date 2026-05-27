import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { format } from "date-fns";
import { DataTable, FilterBar, Kanban, SavedViewsTabs, Select, Tabs, Button, EmptyState, Dialog } from "../../components/ui";
import { FrameworkChips, StatusBadge } from "../../components/grc";
import { useDebouncedValue, useUrlState } from "../../hooks";
import { useEntitiesStore, useUiStore } from "../../stores";
import { ControlNewModal } from "./ControlNewModal";
import { ControlDrawer } from "./ControlDrawer";

const statusColumns: Array<{ id: string; label: string }> = [
  { id: "not_started", label: "Not started" },
  { id: "in_progress", label: "In progress" },
  { id: "implemented", label: "Implemented" },
  { id: "needs_review", label: "Needs review" },
  { id: "failing", label: "Failing" }
];

export function ControlsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [url, setUrl] = useUrlState({
    q: "",
    status: "",
    framework: "",
    owner: "",
    evidence: "",
    view: "table",
    sort: "name",
    drawer: ""
  });
  const controlsMap = useEntitiesStore((state) => state.controls);
  const people = useEntitiesStore((state) => state.people);
  const density = useUiStore((state) => state.density);
  const savedViewsRaw = useUiStore((state) => state.savedViews);
  const controls = useMemo(() => Object.values(controlsMap), [controlsMap]);
  const savedViews = useMemo(() => savedViewsRaw.filter((view) => view.page === "controls"), [savedViewsRaw]);
  const addSavedView = useUiStore((state) => state.addSavedView);
  const updateStatus = useEntitiesStore((state) => state.updateControlStatus);
  const [selected, setSelected] = useState<string[]>([]);
  const [activeView, setActiveView] = useState(savedViews[0]?.id ?? "all");
  const [actionDialog, setActionDialog] = useState<"reassign" | "review" | "archive" | null>(null);
  const debouncedSearch = useDebouncedValue(String(url.q ?? ""), 150);
  const openDrawer = String(url.drawer || "");

  const filtered = useMemo(() => {
    return controls.filter((control) => {
      const matchesText = `${control.code} ${control.name}`.toLowerCase().includes(debouncedSearch.toLowerCase());
      const statusFilter = String(url.status || "");
      const statusMatch = !statusFilter || control.status === statusFilter;
      const ownerFilter = String(url.owner || "");
      const ownerMatch = !ownerFilter || control.ownerId === ownerFilter;
      return matchesText && statusMatch && ownerMatch;
    });
  }, [controls, debouncedSearch, url.owner, url.status]);

  const columns = [
    { key: "id", label: "ID", sortable: true, sortValue: (row: (typeof filtered)[number]) => row.id, render: (row: (typeof filtered)[number]) => <span className="tabular">{row.id}</span> },
    { key: "name", label: "Name", sortable: true, sortValue: (row: (typeof filtered)[number]) => row.name, render: (row: (typeof filtered)[number]) => <button type="button" onClick={() => setUrl({ drawer: `control:${row.id}` })} className="text-left hover:underline">{row.name}</button> },
    {
      key: "frameworks",
      label: "Frameworks",
      render: (row: (typeof filtered)[number]) => <FrameworkChips values={row.frameworkRequirements.map((item) => item.framework)} />
    },
    { key: "status", label: "Status", sortable: true, sortValue: (row: (typeof filtered)[number]) => row.status, render: (row: (typeof filtered)[number]) => <StatusBadge status={row.status} /> },
    { key: "owner", label: "Owner", sortable: true, sortValue: (row: (typeof filtered)[number]) => people[row.ownerId]?.name ?? "", render: (row: (typeof filtered)[number]) => people[row.ownerId]?.name ?? "Unknown" },
    { key: "evidence", label: "Evidence", sortable: true, sortValue: (row: (typeof filtered)[number]) => row.evidenceIds.length, render: (row: (typeof filtered)[number]) => row.evidenceIds.length },
    { key: "last", label: "Last reviewed", sortable: true, sortValue: (row: (typeof filtered)[number]) => row.lastReviewedAt, render: (row: (typeof filtered)[number]) => format(new Date(row.lastReviewedAt), "yyyy-MM-dd") },
    { key: "next", label: "Next review", sortable: true, sortValue: (row: (typeof filtered)[number]) => row.nextReviewAt, render: (row: (typeof filtered)[number]) => format(new Date(row.nextReviewAt), "yyyy-MM-dd") }
  ];
  const controlByStatus = statusColumns.map((column) => ({
    id: column.id,
    title: column.label,
    items: filtered.filter((control) => control.status === column.id)
  }));
  const drawerControlId = openDrawer.startsWith("control:") ? openDrawer.replace("control:", "") : null;
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Controls library</h1>
        <Button onClick={() => navigate("/app/controls/new")}>New control</Button>
      </div>
      <FilterBar
        search={String(url.q || "")}
        onSearch={(value) => setUrl({ q: value })}
        filters={
          <>
            <Select value={String(url.status || "")} onChange={(event) => setUrl({ status: event.target.value })}>
              <option value="">All statuses</option>
              {statusColumns.map((column) => (
                <option key={column.id} value={column.id}>
                  {column.label}
                </option>
              ))}
            </Select>
            <Select value={String(url.owner || "")} onChange={(event) => setUrl({ owner: event.target.value })}>
              <option value="">All owners</option>
              {Object.values(people).map((person) => (
                <option key={person.id} value={person.id}>
                  {person.name}
                </option>
              ))}
            </Select>
          </>
        }
        actions={
          <Tabs
            value={String(url.view || "table")}
            onChange={(view) => setUrl({ view })}
            tabs={[
              { key: "table", label: "Table" },
              { key: "board", label: "Board" }
            ]}
          />
        }
      />
      <SavedViewsTabs
        active={activeView}
        onChange={(id) => {
          setActiveView(id);
          const found = savedViews.find((view) => view.id === id);
          if (found) {
            setUrl(found.filters);
          }
        }}
        items={[{ id: "all", name: "All" }, { id: "my", name: "My controls" }, ...savedViews.map((view) => ({ id: view.id, name: view.name }))]}
        onSaveCurrent={() => {
          const id = `SV-C-${Date.now()}`;
          addSavedView({ id, page: "controls", name: `View ${savedViews.length + 1}`, filters: { q: String(url.q || ""), status: String(url.status || "") } });
        }}
      />
      {filtered.length === 0 ? (
        <EmptyState title="No controls in this view" body="Try clearing a filter or changing status criteria." />
      ) : String(url.view || "table") === "table" ? (
        <DataTable rows={filtered} columns={columns} selected={selected} onSelectedChange={setSelected} density={density} />
      ) : (
        <Kanban
          columns={controlByStatus}
          renderCard={(item) => (
            <div>
              <div className="font-medium">{item.id}</div>
              <div className="text-xs text-[var(--text-secondary)]">{item.name}</div>
            </div>
          )}
          onMove={(id, status) => updateStatus(id, status as (typeof filtered)[number]["status"], "PER-001")}
        />
      )}
      {selected.length > 0 ? (
        <div className="fixed bottom-3 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-[8px] border border-[var(--border)] bg-[var(--bg-surface)] p-2 shadow-[var(--shadow-overlay)]">
          <span className="text-sm">{selected.length} selected</span>
          <Button variant="secondary" onClick={() => setActionDialog("reassign")}>
            Reassign owner
          </Button>
          <Button variant="secondary" onClick={() => setActionDialog("review")}>
            Mark needs review
          </Button>
          <Button variant="danger" onClick={() => setActionDialog("archive")}>
            Archive
          </Button>
        </div>
      ) : null}
      <ControlDrawer controlId={drawerControlId} onClose={() => setUrl({ drawer: "" })} />
      {location.pathname.endsWith("/new") ? <ControlNewModal /> : null}
      <Dialog open={actionDialog != null} title="Confirm bulk action" onClose={() => setActionDialog(null)}>
        <p className="text-sm">This will apply to {selected.length} controls.</p>
        <div className="mt-3 flex justify-end gap-2">
          <Button variant="secondary" onClick={() => setActionDialog(null)}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              useUiStore.getState().addToast({
                title: "Bulk action applied",
                message: `${actionDialog} complete for ${selected.length} controls.`,
                variant: "success"
              });
              setSelected([]);
              setActionDialog(null);
            }}
          >
            Confirm
          </Button>
        </div>
      </Dialog>
    </div>
  );
}
