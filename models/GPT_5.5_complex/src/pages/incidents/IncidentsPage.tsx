import { Link } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";
import { IncidentBadge } from "../../components/grc/StatusPills";
import { PersonName } from "../../components/grc/PersonName";
import { Button, DataTable, FilterBar, type Column } from "../../components/ui";
import { useUrlState } from "../../hooks/useUrlState";
import { useEntitiesStore } from "../../stores/entities";
import type { Incident } from "../../types/domain";

export default function IncidentsPage() {
  const [url, setUrl] = useUrlState("table");
  const incidents = useEntitiesStore(useShallow((state) => Object.values(state.incidents).filter((incident) => !url.filters.severity || incident.severity === url.filters.severity)));
  const columns: Column<Incident>[] = [
    { id: "id", header: "ID", render: (incident) => <Link to={`/app/incidents/${incident.id}`}><code>{incident.id}</code></Link>, sortValue: (incident) => incident.id },
    { id: "title", header: "Title", render: (incident) => incident.title, sortValue: (incident) => incident.title },
    { id: "severity", header: "Severity", render: (incident) => <IncidentBadge severity={incident.severity} />, sortValue: (incident) => incident.severity },
    { id: "state", header: "State", render: (incident) => <IncidentBadge state={incident.state} />, sortValue: (incident) => incident.state },
    { id: "owner", header: "Owner", render: (incident) => <PersonName id={incident.ownerId} />, sortValue: (incident) => incident.ownerId },
    { id: "detected", header: "Detected", render: (incident) => new Date(incident.detectedAt).toLocaleDateString(), sortValue: (incident) => incident.detectedAt },
    { id: "mitigate", header: "TTM", render: (incident) => incident.mitigatedAt ? "2h" : "Open" },
    { id: "resolve", header: "TTR", render: (incident) => incident.resolvedAt ? "6h" : "Open" },
  ];
  return <div className="page"><h1 className="page-title">Incidents</h1><FilterBar search={url.q} onSearch={(q) => setUrl({ q })} filters={[{ key: "severity", label: "Severity", value: url.filters.severity ?? "", options: ["sev1", "sev2", "sev3", "sev4"].map((value) => ({ value, label: value })) }]} onFilter={(key, value) => setUrl({ filters: { [key]: value } })} /><div className="flex gap-2"><Button size="sm" variant={url.view === "table" ? "primary" : "secondary"} onClick={() => setUrl({ view: "table" })}>Table</Button><Button size="sm" variant={url.view === "timeline" ? "primary" : "secondary"} onClick={() => setUrl({ view: "timeline" })}>Timeline</Button></div>{url.view === "timeline" ? <Timeline rows={incidents} /> : <DataTable rows={incidents} columns={columns} getId={(incident) => incident.id} sort={url.sort} onSort={(sort) => setUrl({ sort })} />}</div>;
}

function Timeline({ rows }: { rows: Incident[] }) {
  return <div className="grid gap-2">{rows.map((incident) => <Link key={incident.id} to={`/app/incidents/${incident.id}`} className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3"><IncidentBadge severity={incident.severity} /> <strong>{incident.title}</strong><p className="text-sm text-[var(--text-secondary)]">{new Date(incident.detectedAt).toLocaleString()}</p></Link>)}</div>;
}
