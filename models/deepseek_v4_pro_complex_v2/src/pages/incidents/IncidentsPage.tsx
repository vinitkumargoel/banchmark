// file: src/pages/incidents/IncidentsPage.tsx
import { useState, useMemo, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { format } from "date-fns";
import type { Incident } from "../../types";
import { useEntitiesStore } from "../../stores/useEntitiesStore";
import { useUrlState } from "../../hooks/useUrlState";
import { useDebounce } from "../../hooks/useDebounce";
import { Badge } from "../../components/ui/Badge";
import { Avatar } from "../../components/ui/Avatar";
import { FilterBar } from "../../components/ui/FilterBar";
import { DataTable, type Column } from "../../components/ui/DataTable";
import { EmptyState } from "../../components/ui/EmptyState";

const severityColors: Record<string, "danger" | "warning" | "info"> = {
  sev1: "danger",
  sev2: "warning",
  sev3: "info",
  sev4: "neutral" as "info",
};

const stateColors: Record<string, "danger" | "warning" | "info" | "success"> = {
  open: "danger",
  investigating: "warning",
  mitigated: "info",
  resolved: "info",
  closed: "success",
};

export default function IncidentsPage() {
  const navigate = useNavigate();
  const { getParam, setParam } = useUrlState();
  const searchParam = getParam("q");
  const [search, setSearch] = useState(searchParam);
  const debouncedSearch = useDebounce(search, 150);

  const incidents = useEntitiesStore((s) => s.incidents);
  const people = useEntitiesStore((s) => s.people);

  const lastSynced = useRef(searchParam);
  useEffect(() => { if (debouncedSearch !== lastSynced.current) { lastSynced.current = debouncedSearch; setParam("q", debouncedSearch); } }, [debouncedSearch, setParam]);

  const filtered = useMemo(() => {
    let result = [...incidents];
    if (debouncedSearch) result = result.filter((inc) => inc.title.toLowerCase().includes(debouncedSearch.toLowerCase()));
    return result;
  }, [incidents, debouncedSearch]);

  const columns: Column<Incident>[] = [
    { key: "id", header: "ID", width: "100px", cell: (r) => <span className="mono text-[12px]">{r.id}</span> },
    { key: "title", header: "Title", cell: (r) => <button onClick={() => navigate(`/app/incidents/${r.id}`)} className="text-[13px] font-medium hover:text-accent">{r.title}</button> },
    { key: "severity", header: "Severity", cell: (r) => <Badge variant={severityColors[r.severity] as "danger" | "warning" | "info"}>{r.severity.toUpperCase()}</Badge> },
    { key: "state", header: "State", cell: (r) => <Badge variant={stateColors[r.state] as "danger" | "warning" | "info" | "success"}>{r.state}</Badge> },
    { key: "owner", header: "Owner", cell: (r) => { const p = people.find((pp) => pp.id === r.ownerId); return p ? <span className="flex items-center gap-1"><Avatar name={p.name} size="sm"/><span className="text-[12px]">{p.name}</span></span> : null; }},
    { key: "detected", header: "Detected", cell: (r) => <span className="text-[12px]">{format(new Date(r.detectedAt), "MMM d, yyyy")}</span> },
    { key: "ttm", header: "TtM", cell: (r) => <span className="text-[12px] tabular-nums">{r.timeToMitigate ? `${r.timeToMitigate}m` : "—"}</span> },
    { key: "ttr", header: "TtR", cell: (r) => <span className="text-[12px] tabular-nums">{r.timeToResolve ? `${r.timeToResolve}m` : "—"}</span> },
  ];

  return (
    <div className="p-6">
      <h1 className="text-[24px] font-semibold text-text-primary mb-4">Incidents</h1>
      <FilterBar searchValue={search} onSearchChange={setSearch} searchPlaceholder="Search incidents…" chips={[]} onRemoveChip={() => {}} className="mb-4" />
      {filtered.length === 0 ? (
        <EmptyState title="No incidents found" />
      ) : (
        <DataTable columns={columns} data={filtered} keyExtractor={(inc) => inc.id} selectedIds={new Set()} onSelectionChange={() => {}} />
      )}
    </div>
  );
}