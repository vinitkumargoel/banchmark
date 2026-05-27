import { useMemo } from "react";
import { useShallow } from "zustand/react/shallow";
import { FrameworkChips } from "../components/grc/FrameworkChips";
import { PersonName } from "../components/grc/PersonName";
import { EvidenceStatusBadge } from "../components/grc/StatusPills";
import { DataTable, EmptyState, FilterBar, Button, type Column } from "../components/ui";
import { DevErrorButton } from "../components/layout/DevErrorButton";
import { useDebounced } from "../hooks/useDebounced";
import { useUrlState } from "../hooks/useUrlState";
import { useEntitiesStore } from "../stores/entities";
import type { Evidence } from "../types/domain";

export default function EvidencePage() {
  const [url, setUrl] = useUrlState("table");
  const evidence = useEntitiesStore(useShallow((state) => Object.values(state.evidence)));
  const controls = useEntitiesStore((state) => state.controls);
  const q = useDebounced(url.q);
  const rows = useMemo(() => evidence.filter((item) => matches(item, q, url.filters)), [evidence, q, url.filters]);
  const columns: Column<Evidence>[] = [
    { id: "name", header: "Name", render: (item) => item.name, sortValue: (item) => item.name },
    { id: "type", header: "Type", render: (item) => item.type, sortValue: (item) => item.type },
    { id: "controls", header: "Controls", render: (item) => <span className="flex flex-wrap gap-1">{item.controlIds.slice(0, 3).map((id) => <code key={id}>{id}</code>)}</span> },
    { id: "status", header: "Status", render: (item) => <EvidenceStatusBadge status={item.status} />, sortValue: (item) => item.status },
    { id: "due", header: "Next due", render: (item) => new Date(item.nextDue).toLocaleDateString(), sortValue: (item) => item.nextDue },
    { id: "owner", header: "Owner", render: (item) => <PersonName id={item.ownerId} />, sortValue: (item) => item.ownerId },
    { id: "source", header: "Source", render: (item) => item.source, sortValue: (item) => item.source },
  ];
  return (
    <div className="page">
      <DevErrorButton />
      <h1 className="page-title">Evidence</h1>
      <FilterBar search={url.q} onSearch={(value) => setUrl({ q: value })} filters={[{ key: "status", label: "Status", value: url.filters.status ?? "", options: ["current", "expiring_soon", "expired", "missing"].map((value) => ({ value, label: value })) }, { key: "type", label: "Type", value: url.filters.type ?? "", options: ["screenshot", "configuration export", "policy doc", "log sample", "attestation", "report", "ticket"].map((value) => ({ value, label: value })) }]} onFilter={(key, value) => setUrl({ filters: { [key]: value } })} />
      <div className="flex gap-2"><Button size="sm" variant={url.view === "table" ? "primary" : "secondary"} onClick={() => setUrl({ view: "table" })}>Table</Button><Button size="sm" variant={url.view === "calendar" ? "primary" : "secondary"} onClick={() => setUrl({ view: "calendar" })}>Calendar</Button></div>
      {rows.length === 0 ? <EmptyState title={`No ${url.filters.status ?? ""} evidence found`} body="Try another framework, owner, or due date window." /> : url.view === "calendar" ? <Calendar rows={rows} /> : <DataTable rows={rows} columns={columns} getId={(item) => item.id} sort={url.sort} onSort={(sort) => setUrl({ sort })} />}
      <div className="sr-only"><FrameworkChips mappings={Object.values(controls)[0]?.frameworkMappings ?? []} /></div>
    </div>
  );
}

function Calendar({ rows }: { rows: Evidence[] }) {
  const days = Array.from({ length: 35 }, (_, index) => index + 1);
  return <div className="grid grid-cols-7 gap-2">{days.map((day) => <div key={day} className="min-h-28 rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 text-xs"><strong>{day}</strong>{rows.filter((item) => new Date(item.nextDue).getDate() === day).slice(0, 3).map((item) => <div key={item.id} className="mt-1 rounded bg-[var(--bg-surface-2)] p-1">{item.name}</div>)}</div>)}</div>;
}

function matches(item: Evidence, q: string, filters: Record<string, string>): boolean {
  if (q && !`${item.name} ${item.type}`.toLowerCase().includes(q.toLowerCase())) return false;
  if (filters.status && item.status !== filters.status) return false;
  if (filters.type && item.type !== filters.type) return false;
  return true;
}
