import { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";
import { Avatar, Button, Card, Drawer, Input, Select } from "@/components/ui";
import { FilterBar, SavedViewsTabs, DataTable, Kanban, ControlStatusBadge, FrameworkChip } from "@/components/grc";
import { PageFrame } from "./_shared/PageFrame";
import { useEntitiesStore, selectControlById, selectCurrentUser } from "@/stores/useEntitiesStore";
import { useUiStore } from "@/stores/useUiStore";
import { useUrlState } from "@/hooks/useUrlState";
import { dataset } from "@/data";

const statusOptions = ["not_started", "in_progress", "implemented", "needs_review", "failing"] as const;

export function ControlsPage(): JSX.Element {
  const controls = useEntitiesStore(useShallow((state) => Object.values(state.controls)));
  const people = useEntitiesStore(useShallow((state) => Object.values(state.people)));
  const currentUser = useEntitiesStore(selectCurrentUser);
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [urlState, setUrlState] = useUrlState({ q: "", view: "table", status: "", owner: "", framework: "", sort: "name:asc" });
  const views = useUiStore((state) => state.savedViews.controls ?? []);
  const addSavedView = useUiStore((state) => state.addSavedView);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [lastIndex, setLastIndex] = useState<number | null>(null);
  const controlId = searchParams.get("drawer")?.split(":")[1] ?? "";
  const control = useEntitiesStore(selectControlById(controlId));

  const filtered = useMemo(() => controls.filter((control) => {
    const query = urlState.q.toLowerCase();
    const matchesQuery = !query || `${control.id} ${control.name} ${control.description}`.toLowerCase().includes(query);
    const matchesStatus = !urlState.status || control.status === urlState.status;
    const matchesOwner = !urlState.owner || control.ownerId === urlState.owner;
    const matchesFramework = !urlState.framework || control.frameworkRequirements[0]!.frameworkKey === urlState.framework;
    return matchesQuery && matchesStatus && matchesOwner && matchesFramework;
  }), [controls, urlState]);

  const sorted = useMemo(() => {
    const [key, direction] = urlState.sort.split(":") as [string, "asc" | "desc"];
    return [...filtered].sort((left, right) => {
      const a = key === "status" ? left.status : key === "owner" ? dataset.people[left.ownerId]?.name ?? "" : left.name;
      const b = key === "status" ? right.status : key === "owner" ? dataset.people[right.ownerId]?.name ?? "" : right.name;
      return direction === "asc" ? a.localeCompare(b) : b.localeCompare(a);
    });
  }, [filtered, urlState.sort]);

  const columns = [
    { id: "id", header: "ID", accessor: (row: typeof controls[number]) => <span className="font-mono text-xs">{row.id}</span> },
    { id: "name", header: "Name", sortable: true, accessor: (row: typeof controls[number]) => <div><div className="font-medium">{row.name}</div><div className="text-xs text-[var(--text-secondary)]">{row.description}</div></div> },
    { id: "frameworks", header: "Frameworks", accessor: (row: typeof controls[number]) => <div className="flex flex-wrap gap-1">{row.frameworkRequirements.map((req) => <FrameworkChip key={req.frameworkKey} keyName={req.frameworkKey} />)}</div> },
    { id: "status", header: "Status", sortable: true, accessor: (row: typeof controls[number]) => <ControlStatusBadge status={row.status} /> },
    { id: "owner", header: "Owner", sortable: true, accessor: (row: typeof controls[number]) => <div className="flex items-center gap-2"><Avatar name={dataset.people[row.ownerId]?.name ?? "Owner"} /><span>{dataset.people[row.ownerId]?.name}</span></div> },
    { id: "evidence", header: "Evidence", accessor: (row: typeof controls[number]) => row.evidence.length },
    { id: "last", header: "Last reviewed", accessor: (row: typeof controls[number]) => new Date(row.lastReviewedAt).toLocaleDateString() },
    { id: "next", header: "Next review", accessor: (row: typeof controls[number]) => new Date(row.nextReviewAt).toLocaleDateString() },
  ];

  const [view, setView] = useState(urlState.view);
  const activeView = views[0]?.id ?? "all";

  return <PageFrame title="Controls" actions={<><Button tone="secondary" size="sm" onClick={() => navigate("/app/controls/new")}>New control</Button></>}><div className="space-y-4"><FilterBar><Input data-page-search placeholder="Search controls" value={urlState.q} onChange={(event) => setUrlState({ q: event.target.value })} className="max-w-sm" /><Select value={urlState.framework} onChange={(event) => setUrlState({ framework: event.target.value })}><option value="">All frameworks</option>{Object.entries(dataset.frameworks).map(([key, framework]) => <option key={key} value={key}>{framework.name}</option>)}</Select><Select value={urlState.status} onChange={(event) => setUrlState({ status: event.target.value })}><option value="">All statuses</option>{statusOptions.map((status) => <option key={status} value={status}>{status.replaceAll("_", " ")}</option>)}</Select><Select value={urlState.owner} onChange={(event) => setUrlState({ owner: event.target.value })}><option value="">All owners</option>{people.map((person) => <option key={person.id} value={person.id}>{person.name}</option>)}</Select><Select value={urlState.view} onChange={(event) => { setUrlState({ view: event.target.value }); setView(event.target.value); }}><option value="table">Table</option><option value="board">Board</option></Select></FilterBar><SavedViewsTabs views={views} activeId={activeView} onSelect={(id) => { const view = views.find((item) => item.id === id); if (view) setUrlState(view.query); }} onSave={() => addSavedView("controls", { id: `controls-${Date.now()}`, label: "Saved view", page: "controls", query: { q: urlState.q, status: urlState.status, owner: urlState.owner, framework: urlState.framework, view: urlState.view, sort: urlState.sort } })} />{view === "table" ? <DataTable rows={sorted} columns={columns} selectedIds={new Set(selectedIds)} onSelectAll={(checked) => setSelectedIds(checked ? sorted.map((item) => item.id) : [])} onSelectRow={(id, shiftKey, metaKey) => { const index = sorted.findIndex((item) => item.id === id); if (shiftKey && lastIndex !== null) { const start = Math.min(index, lastIndex); const end = Math.max(index, lastIndex); const range = sorted.slice(start, end + 1).map((item) => item.id); setSelectedIds(Array.from(new Set([...selectedIds, ...range]))); } else if (metaKey) { setSelectedIds((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]); } else { setSelectedIds([id]); } setLastIndex(index); }} onRowClick={(row) => setSearchParams({ drawer: `control:${row.id}` })} /> : <Kanban columns={statusOptions.map((status) => ({ id: status, title: status.replaceAll("_", " "), items: sorted.filter((item) => item.status === status) }))} renderCard={(item) => <div className="space-y-1"><div className="font-medium">{item.name}</div><div className="text-xs text-[var(--text-secondary)]">{item.id}</div></div>} onMove={(itemId, columnId) => { useEntitiesStore.getState().updateControlStatus(itemId, columnId as typeof statusOptions[number], currentUser?.id ?? people[0]!.id); setUrlState({ view: "board" }); }} />}{selectedIds.length > 0 ? <Card className="sticky bottom-4 flex items-center justify-between gap-3 p-[var(--card-pad)]"><div className="text-sm">{selectedIds.length} selected</div><div className="flex gap-2"><Button tone="secondary" size="sm" onClick={() => useEntitiesStore.getState().updateControl(selectedIds[0]!, { ownerId: people[1]?.id ?? people[0]!.id }, currentUser?.id ?? people[0]!.id, "reassigned owner")}>Reassign owner</Button><Button tone="secondary" size="sm">Mark needs review</Button><Button tone="danger" size="sm">Archive</Button></div></Card> : null}<Drawer open={Boolean(control)} onOpenChange={(open) => { if (!open) setSearchParams({}); }} title={control?.name ?? "Control detail"}>{control ? <div className="space-y-4 p-4"><div className="flex items-center gap-2"><span className="font-mono text-xs">{control.id}</span><ControlStatusBadge status={control.status} /></div><div className="text-sm text-[var(--text-secondary)]">{control.description}</div><div className="grid gap-2 md:grid-cols-2"><Card className="p-3 text-sm"><div className="text-xs uppercase tracking-[0.06em] text-[var(--text-tertiary)]">Overview</div><div className="mt-2 space-y-2">{control.guidance}<div className="text-xs text-[var(--text-secondary)]">Cadence: {control.reviewCadence}</div></div></Card><Card className="p-3 text-sm"><div className="text-xs uppercase tracking-[0.06em] text-[var(--text-tertiary)]">Evidence</div><div className="mt-2 space-y-2">{control.evidence.map((item) => <div key={item.id} className="text-xs text-[var(--text-secondary)]">{item.evidenceId}</div>)}</div></Card></div></div> : null}</Drawer></div></PageFrame>;
}
