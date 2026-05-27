import { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";
import { ControlDrawer } from "../../components/grc/ControlDrawer";
import { FrameworkChips } from "../../components/grc/FrameworkChips";
import { PersonName } from "../../components/grc/PersonName";
import { ControlStatusBadge } from "../../components/grc/StatusPills";
import { Button, Card, DataTable, Dialog, EmptyState, FilterBar, Kanban, SavedViewsTabs, type Column } from "../../components/ui";
import { DevErrorButton } from "../../components/layout/DevErrorButton";
import { useDebounced } from "../../hooks/useDebounced";
import { useUrlState } from "../../hooks/useUrlState";
import { useEntitiesStore } from "../../stores/entities";
import { useToast } from "../../components/ui";
import type { Control, ControlStatus } from "../../types/domain";

const statuses: ControlStatus[] = ["not_started", "in_progress", "implemented", "needs_review", "failing"];

export default function ControlsPage() {
  const [url, setUrl] = useUrlState("table");
  const [params, setParams] = useSearchParams();
  const [selected, setSelected] = useState<string[]>([]);
  const [confirm, setConfirm] = useState<ControlStatus | null>(null);
  const controls = useEntitiesStore(useShallow((state) => Object.values(state.controls)));
  const move = useEntitiesStore((state) => state.updateControlStatus);
  const bulk = useEntitiesStore((state) => state.bulkMarkControls);
  const create = useEntitiesStore((state) => state.createControl);
  const toast = useToast();
  const q = useDebounced(url.q);
  const navigate = useNavigate();
  const rows = useMemo(() => controls.filter((control) => matches(control, q, url.filters)), [controls, q, url.filters]);
  const columns: Column<Control>[] = [
    { id: "id", header: "ID", render: (control) => <code>{control.id}</code>, sortValue: (control) => control.id },
    { id: "name", header: "Name", render: (control) => control.name, sortValue: (control) => control.name },
    { id: "frameworks", header: "Frameworks", render: (control) => <FrameworkChips mappings={control.frameworkMappings} /> },
    { id: "status", header: "Status", render: (control) => <ControlStatusBadge status={control.status} />, sortValue: (control) => control.status },
    { id: "owner", header: "Owner", render: (control) => <PersonName id={control.ownerId} />, sortValue: (control) => control.ownerId },
    { id: "evidence", header: "Evidence", render: (control) => control.evidenceIds.length, sortValue: (control) => control.evidenceIds.length },
    { id: "review", header: "Next review", render: (control) => new Date(control.nextReview).toLocaleDateString(), sortValue: (control) => control.nextReview },
  ];
  const openDrawer = (id: string) => {
    params.set("drawer", `control:${id}`);
    setParams(params, { replace: true });
  };
  const drawer = params.get("drawer")?.startsWith("control:") ? params.get("drawer")?.replace("control:", "") ?? null : null;
  return (
    <div className="page">
      <DevErrorButton />
      <div className="flex flex-wrap items-center justify-between gap-3"><h1 className="page-title">Controls library</h1><Button variant="primary" onClick={() => navigate("/app/controls/new")}>New control</Button></div>
      <SavedViewsTabs page="controls" active={new URLSearchParams(url.filters).toString()} views={[{ name: "All", query: "" }, { name: "My controls", query: "owner=PER-001" }, { name: "Failing", query: "status=failing" }, { name: "No evidence", query: "evidence=none" }]} onSelect={(query) => setUrl({ filters: Object.fromEntries(new URLSearchParams(query)) })} />
      <FilterBar search={url.q} onSearch={(value) => setUrl({ q: value })} filters={[{ key: "status", label: "Status", value: url.filters.status ?? "", options: statuses.map((status) => ({ value: status, label: status })) }, { key: "owner", label: "Owner", value: url.filters.owner ?? "", options: [{ value: "PER-001", label: "My controls" }] }, { key: "evidence", label: "Evidence", value: url.filters.evidence ?? "", options: [{ value: "none", label: "No evidence" }] }]} onFilter={(key, value) => setUrl({ filters: { [key]: value } })} />
      <div className="flex gap-2"><Button size="sm" variant={url.view === "table" ? "primary" : "secondary"} onClick={() => setUrl({ view: "table" })}>Table</Button><Button size="sm" variant={url.view === "board" ? "primary" : "secondary"} onClick={() => setUrl({ view: "board" })}>Board</Button></div>
      {rows.length === 0 ? <EmptyState title="No controls match this view" body="Adjust filters or save a different view for this control set." /> : url.view === "board" ? <Kanban columns={statuses.map((status) => ({ id: status, title: status }))} items={rows} getId={(control) => control.id} getStatus={(control) => control.status} onMove={(id, status) => move(id, status)} render={(control) => <div><code>{control.id}</code><div className="mt-1 font-medium">{control.name}</div><PersonName id={control.ownerId} /></div>} /> : <DataTable rows={rows} columns={columns} getId={(control) => control.id} sort={url.sort} onSort={(sort) => setUrl({ sort })} selected={selected} onSelect={setSelected} onRowClick={(control) => openDrawer(control.id)} />}
      {selected.length ? <Card className="sticky bottom-4 flex flex-wrap items-center justify-between gap-2"><span>{selected.length} selected</span><div className="flex gap-2"><Button onClick={() => setConfirm("needs_review")}>Mark needs review</Button><Button onClick={() => setConfirm("failing")}>Archive</Button><Button onClick={() => setConfirm("implemented")}>Reassign owner</Button></div></Card> : null}
      <Dialog open={Boolean(confirm)} title="Confirm bulk action" onClose={() => setConfirm(null)}><p className="mb-3 text-sm text-[var(--text-secondary)]">Apply this change to selected controls?</p><Button variant="primary" onClick={() => { if (confirm) bulk(selected, confirm); toast({ kind: "success", title: "Controls updated" }); setConfirm(null); setSelected([]); }}>Confirm</Button></Dialog>
      <Dialog open={location.pathname.endsWith("/new")} title="New control" onClose={() => navigate("/app/controls")}><NewControl onCreate={(name) => { create(name, "PER-001"); navigate("/app/controls"); toast({ kind: "success", title: "Control created" }); }} /></Dialog>
      <ControlDrawer controlId={drawer} />
    </div>
  );
}

function NewControl({ onCreate }: { onCreate: (name: string) => void }) {
  const [name, setName] = useState("");
  return <div className="grid gap-3"><input className="h-9 rounded-md border border-[var(--border)] bg-[var(--bg-surface)] px-3" value={name} onChange={(event) => setName(event.target.value)} placeholder="Control name" /><Button disabled={!name} onClick={() => onCreate(name)}>Create</Button></div>;
}

function matches(control: Control, q: string, filters: Record<string, string>): boolean {
  const haystack = `${control.id} ${control.name}`.toLowerCase();
  if (q && !haystack.includes(q.toLowerCase())) return false;
  if (filters.status && control.status !== filters.status) return false;
  if (filters.owner && control.ownerId !== filters.owner) return false;
  if (filters.evidence === "none" && control.evidenceIds.length > 0) return false;
  return true;
}
