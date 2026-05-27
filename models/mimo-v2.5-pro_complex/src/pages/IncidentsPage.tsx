import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { AlertOctagon } from "lucide-react";
import { useIncidents, usePeople } from "../stores/entities-store";
import { DataTable, type Column } from "../components/ui/DataTable";
import { FilterBar } from "../components/ui/FilterBar";
import { Badge } from "../components/ui/Badge";
import { Avatar } from "../components/ui/Avatar";
import { StatusDot } from "../components/ui/StatusDot";
import { EmptyState } from "../components/ui/EmptyState";
import { getIncidentStateColor, getSeverityColor, type Incident, type IncidentSeverity, type IncidentState } from "../types";
import { format, differenceInHours } from "date-fns";

const stateLabels: Record<IncidentState, string> = { open: "Open", investigating: "Investigating", mitigated: "Mitigated", resolved: "Resolved", closed: "Closed" };
const severityLabels: Record<IncidentSeverity, string> = { sev1: "SEV-1", sev2: "SEV-2", sev3: "SEV-3", sev4: "SEV-4" };

export default function IncidentsPage() {
  const incidentsRecord = useIncidents();
  const peopleRecord = usePeople();
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") ?? "";

  const incidents = useMemo(() => Object.values(incidentsRecord), [incidentsRecord]);
  const people = useMemo(() => Object.values(peopleRecord), [peopleRecord]);

  const personMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const p of people) map[p.id] = p.name;
    return map;
  }, [people]);

  const filteredIncidents = useMemo(() => {
    if (!search) return incidents;
    const q = search.toLowerCase();
    return incidents.filter((i) => i.title.toLowerCase().includes(q) || i.id.toLowerCase().includes(q));
  }, [incidents, search]);

  const columns: Column<Incident>[] = [
    { id: "id", header: "ID", accessor: (row) => <span className="font-mono text-xs text-[var(--text-secondary)]">{row.id}</span>, width: "120px" },
    { id: "title", header: "Title", accessor: (row) => <span className="font-medium text-[var(--text-primary)] truncate">{row.title}</span> },
    { id: "severity", header: "Severity", accessor: (row) => <Badge variant="outline"><span style={{ color: getSeverityColor(row.severity) }}>{severityLabels[row.severity]}</span></Badge>, width: "80px" },
    { id: "state", header: "State", accessor: (row) => <Badge variant={getIncidentStateColor(row.state)}><StatusDot color={getIncidentStateColor(row.state)} />{stateLabels[row.state]}</Badge>, width: "120px" },
    { id: "owner", header: "Owner", accessor: (row) => <div className="flex items-center gap-2"><Avatar name={personMap[row.ownerId] ?? "Unknown"} size="sm" /><span className="text-xs text-[var(--text-secondary)]">{personMap[row.ownerId] ?? "Unknown"}</span></div>, width: "140px" },
    { id: "detected", header: "Detected", accessor: (row) => <span className="text-xs text-[var(--text-secondary)] tabular-nums">{format(new Date(row.detectedAt), "MMM d, yyyy")}</span>, width: "120px" },
    { id: "ttm", header: "Time to Mitigate", accessor: (row) => { if (!row.mitigatedAt) return <span className="text-xs text-[var(--text-tertiary)]">—</span>; const hours = differenceInHours(new Date(row.mitigatedAt), new Date(row.detectedAt)); return <span className="text-xs tabular-nums text-[var(--text-secondary)]">{hours}h</span>; }, width: "120px" },
    { id: "ttr", header: "Time to Resolve", accessor: (row) => { if (!row.resolvedAt) return <span className="text-xs text-[var(--text-tertiary)]">—</span>; const hours = differenceInHours(new Date(row.resolvedAt), new Date(row.detectedAt)); return <span className="text-xs tabular-nums text-[var(--text-secondary)]">{hours}h</span>; }, width: "120px" },
  ];

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-semibold text-[var(--text-primary)]">Incidents</h1>
      <FilterBar searchValue={search} onSearchChange={(v) => setSearchParams((prev) => { const n = new URLSearchParams(prev); if (v) n.set("search", v); else n.delete("search"); return n; }, { replace: true })} searchPlaceholder="Search incidents…" />
      <DataTable columns={columns} data={filteredIncidents} getRowId={(row) => row.id} emptyState={<EmptyState icon={AlertOctagon} title="No incidents found" description="Try adjusting your filters." />} />
    </div>
  );
}
