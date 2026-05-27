import { formatDistanceStrict } from "date-fns";
import { useMemo } from "react";
import { Link } from "react-router-dom";
import { DataTable, EmptyState, FilterBar, Select, Tabs } from "../../components/ui";
import { useUrlState } from "../../hooks";
import { useEntitiesStore } from "../../stores";

export function IncidentsPage() {
  const [url, setUrl] = useUrlState({ severity: "", state: "", owner: "", view: "table" });
  const incidentsMap = useEntitiesStore((state) => state.incidents);
  const people = useEntitiesStore((state) => state.people);
  const incidents = useMemo(() => Object.values(incidentsMap), [incidentsMap]);
  const filtered = useMemo(
    () =>
      incidents.filter((incident) => {
        const severityMatch = !url.severity || incident.severity === url.severity;
        const stateMatch = !url.state || incident.state === url.state;
        const ownerMatch = !url.owner || incident.ownerId === url.owner;
        return severityMatch && stateMatch && ownerMatch;
      }),
    [incidents, url.owner, url.severity, url.state]
  );
  const columns = [
    { key: "id", label: "ID", render: (row: (typeof filtered)[number]) => <Link to={`/app/incidents/${row.id}`}>{row.id}</Link> },
    { key: "title", label: "Title", render: (row: (typeof filtered)[number]) => row.title },
    { key: "severity", label: "Severity", render: (row: (typeof filtered)[number]) => row.severity.toUpperCase() },
    { key: "state", label: "State", render: (row: (typeof filtered)[number]) => row.state.replace("_", " ") },
    { key: "owner", label: "Owner", render: (row: (typeof filtered)[number]) => people[row.ownerId]?.name ?? "Unknown" },
    { key: "detected", label: "Detected at", render: (row: (typeof filtered)[number]) => new Date(row.detectedAt).toLocaleDateString() },
    {
      key: "ttm",
      label: "Time-to-mitigate",
      render: (row: (typeof filtered)[number]) => (row.mitigatedAt ? formatDistanceStrict(new Date(row.detectedAt), new Date(row.mitigatedAt)) : "—")
    },
    {
      key: "ttr",
      label: "Time-to-resolve",
      render: (row: (typeof filtered)[number]) => (row.resolvedAt ? formatDistanceStrict(new Date(row.detectedAt), new Date(row.resolvedAt)) : "—")
    }
  ];
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-semibold">Incidents</h1>
      <FilterBar
        search=""
        onSearch={() => undefined}
        filters={
          <>
            <Select value={String(url.severity)} onChange={(event) => setUrl({ severity: event.target.value })}>
              <option value="">All severities</option>
              {["sev1", "sev2", "sev3", "sev4"].map((value) => (
                <option key={value}>{value}</option>
              ))}
            </Select>
            <Select value={String(url.state)} onChange={(event) => setUrl({ state: event.target.value })}>
              <option value="">All states</option>
              {["open", "investigating", "mitigated", "resolved", "closed"].map((value) => (
                <option key={value}>{value}</option>
              ))}
            </Select>
          </>
        }
        actions={<Tabs value={String(url.view)} onChange={(view) => setUrl({ view })} tabs={[{ key: "table", label: "Table" }, { key: "timeline", label: "Timeline" }]} />}
      />
      {filtered.length === 0 ? (
        <EmptyState title="No incidents found" body="Adjust incident filters to expand results." />
      ) : String(url.view) === "table" ? (
        <DataTable rows={filtered} columns={columns} selected={[]} onSelectedChange={() => undefined} />
      ) : (
        <div className="space-y-2">
          {filtered
            .slice()
            .sort((a, b) => a.detectedAt.localeCompare(b.detectedAt))
            .map((incident) => (
              <div key={incident.id} className="rounded-[8px] border border-[var(--border-subtle)] p-3">
                <div className="text-xs text-[var(--text-secondary)]">{new Date(incident.detectedAt).toLocaleDateString()}</div>
                <div className="mt-1 text-sm">
                  <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[var(--severity-high)]" />
                  <Link to={`/app/incidents/${incident.id}`}>{incident.title}</Link>
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
