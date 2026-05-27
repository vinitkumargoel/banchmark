import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CheckSquare } from "lucide-react";
import { DataTable, type DataColumn } from "@/components/composites/DataTable";
import { FilterBar } from "@/components/composites/FilterBar";
import { Kanban } from "@/components/composites/Kanban";
import { SavedViewsTabs } from "@/components/composites/SavedViewsTabs";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Tabs } from "@/components/ui/Tabs";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { useUrlState } from "@/hooks/use-url-state";
import { ControlDrawer } from "@/pages/controls/ControlDrawer";
import { DevRouteCrash } from "@/pages/shared/DevRouteCrash";
import { PageHeader } from "@/pages/shared/PageHeader";
import { useEntitiesStore } from "@/stores/entities-store";
import { selectCurrentUser } from "@/stores/entities-selectors";
import { useUiStore } from "@/stores/ui-store";

export default function ControlsPage() {
  const currentUser = useEntitiesStore(selectCurrentUser);
  const controlsRecord = useEntitiesStore((state) => state.controls);
  const people = useEntitiesStore((state) => state.people);
  const moveControl = useEntitiesStore((state) => state.moveControlStatus);
  const bulkUpdate = useEntitiesStore((state) => state.bulkUpdateControls);
  const pushToast = useUiStore((state) => state.pushToast);
  const savedViewsRecord = useUiStore((state) => state.savedViews);
  const saveView = useUiStore((state) => state.saveView);
  const [searchParams, setSearchParams] = useSearchParams();
  const [urlState, setUrlState] = useUrlState({ search: "", view: "table", status: "", sort: "title" });
  const controls = useMemo(() => Object.values(controlsRecord), [controlsRecord]);
  const savedViews = useMemo(
    () => savedViewsRecord.filter((view) => view.page === "controls"),
    [savedViewsRecord],
  );
  const [activeView, setActiveView] = useState(savedViews[0]?.id ?? "");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const search = useDebouncedValue(urlState.search);
  const filtered = useMemo(
    () =>
      controls
        .filter((item) => item.title.toLowerCase().includes(search.toLowerCase()) || item.id.toLowerCase().includes(search.toLowerCase()))
        .filter((item) => (urlState.status ? item.status === urlState.status : true)),
    [controls, search, urlState.status],
  );

  const columns: DataColumn<(typeof controls)[number]>[] = [
    { key: "id", label: "ID", render: (item) => <span className="mono">{item.id}</span>, sortable: true },
    { key: "name", label: "Name", render: (item) => item.title, sortable: true },
    { key: "frameworks", label: "Frameworks", render: (item) => <div className="flex flex-wrap gap-1">{item.frameworkRequirements.slice(0, 2).map((mapping) => <Badge key={mapping.code} value={mapping.framework.toUpperCase()} tone="info" />)}</div> },
    { key: "status", label: "Status", render: (item) => <Badge value={item.status} />, sortable: true },
    { key: "owner", label: "Owner", render: (item) => <div className="flex items-center gap-2"><Avatar name={people[item.ownerId]?.name ?? "Owner"} size={24} />{people[item.ownerId]?.name}</div> },
    { key: "evidence", label: "Evidence", render: (item) => item.evidenceIds.length, sortable: true },
    { key: "reviewed", label: "Last reviewed", render: (item) => item.lastReviewed.slice(0, 10), sortable: true },
    { key: "next", label: "Next review", render: (item) => item.nextReview.slice(0, 10), sortable: true },
  ];

  const boardColumns = ["not_started", "in_progress", "implemented", "needs_review", "failing"].map((status) => ({
    id: status,
    title: status.replace(/_/g, " "),
    items: filtered.filter((item) => item.status === status),
  }));

  const drawer = searchParams.get("drawer");
  const controlId = drawer?.startsWith("control:") ? drawer.replace("control:", "") : undefined;

  return (
    <div className="page-shell grid gap-4">
      <DevRouteCrash />
      <PageHeader title="Controls" actions={<Button>Create control</Button>} />
      <SavedViewsTabs
        value={activeView}
        onChange={setActiveView}
        views={savedViews}
        onSave={() => saveView({ id: `custom-${Date.now()}`, label: "Saved view", page: "controls", query: urlState })}
      />
      <FilterBar>
        <Input placeholder="Search controls" value={urlState.search} onChange={(event) => setUrlState({ search: event.target.value })} />
        <Select options={[{ label: "All statuses", value: "" }, { label: "Implemented", value: "implemented" }, { label: "Needs review", value: "needs_review" }, { label: "Failing", value: "failing" }]} value={urlState.status} onChange={(event) => setUrlState({ status: event.target.value })} />
        <Tabs value={urlState.view} onChange={(value) => setUrlState({ view: value })} items={[{ label: "Table", value: "table" }, { label: "Board", value: "board" }]} />
      </FilterBar>
      {filtered.length === 0 ? (
        <EmptyState icon={CheckSquare} title="No controls match this view" body="Try broadening the search or clearing one of the active filters." />
      ) : urlState.view === "table" ? (
        <DataTable
          items={filtered}
          columns={columns}
          rowKey={(item) => item.id}
          selectedIds={selectedIds}
          onSelectedIdsChange={(_ids, itemId) =>
            setSelectedIds((state) => (state.includes(itemId) ? state.filter((id) => id !== itemId) : [...state, itemId]))
          }
          onRowClick={(item) => setSearchParams({ drawer: `control:${item.id}` })}
        />
      ) : (
        <Kanban
          columns={boardColumns}
          getId={(item) => item.id}
          renderCard={(item) => (
            <Card className="grid gap-2">
              <div className="mono text-xs">{item.id}</div>
              <div className="text-sm font-medium">{item.title}</div>
              <div className="text-xs text-[var(--text-secondary)]">{people[item.ownerId]?.name}</div>
            </Card>
          )}
          onMove={(itemId, columnId) => moveControl(itemId, columnId as (typeof controls)[number]["status"], currentUser?.id ?? "per-0001")}
        />
      )}
      {selectedIds.length > 0 ? (
        <Card className="sticky bottom-4 z-20 flex items-center justify-between">
          <div>{selectedIds.length} selected</div>
          <div className="flex gap-2">
            <Button tone="secondary" onClick={() => { bulkUpdate(selectedIds, "needs_review", currentUser?.id ?? "per-0001"); pushToast({ title: "Controls updated", body: "Selected controls were marked for review.", tone: "success" }); }}>Mark needs review</Button>
            <Button tone="secondary" onClick={() => { bulkUpdate(selectedIds, "owner", currentUser?.id ?? "per-0001", currentUser?.id); pushToast({ title: "Owner changed", body: "Selected controls were assigned to you.", tone: "info" }); }}>Reassign owner</Button>
          </div>
        </Card>
      ) : null}
      <ControlDrawer controlId={controlId} onClose={() => setSearchParams({})} />
    </div>
  );
}
