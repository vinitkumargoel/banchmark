import { DataTable, type DataColumn } from "@/components/composites/DataTable";
import { FilterBar } from "@/components/composites/FilterBar";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Tabs } from "@/components/ui/Tabs";
import { useUrlState } from "@/hooks/use-url-state";
import { DevRouteCrash } from "@/pages/shared/DevRouteCrash";
import { PageHeader } from "@/pages/shared/PageHeader";
import { useEntitiesStore } from "@/stores/entities-store";

export default function IncidentsPage() {
  const incidents = Object.values(useEntitiesStore((state) => state.incidents));
  const [urlState, setUrlState] = useUrlState({ search: "", state: "", view: "table" });
  const filtered = incidents.filter((item) => item.title.toLowerCase().includes(urlState.search.toLowerCase())).filter((item) => (urlState.state ? item.state === urlState.state : true));
  const columns: DataColumn<(typeof incidents)[number]>[] = [
    { key: "id", label: "ID", render: (item) => item.id },
    { key: "title", label: "Title", render: (item) => item.title },
    { key: "severity", label: "Severity", render: (item) => <Badge value={item.severity} /> },
    { key: "state", label: "State", render: (item) => <Badge value={item.state} /> },
    { key: "owner", label: "Owner", render: (item) => item.ownerId },
    { key: "detected", label: "Detected", render: (item) => item.detectedAt.slice(0, 10) },
    { key: "mitigate", label: "Mitigated", render: (item) => item.mitigatedAt?.slice(0, 10) ?? "—" },
    { key: "resolve", label: "Resolved", render: (item) => item.resolvedAt?.slice(0, 10) ?? "—" },
  ];
  return (
    <div className="page-shell grid gap-4">
      <DevRouteCrash />
      <PageHeader title="Incidents" />
      <FilterBar>
        <Input placeholder="Search incidents" value={urlState.search} onChange={(event) => setUrlState({ search: event.target.value })} />
        <Select options={[{ label: "All states", value: "" }, { label: "Open", value: "open" }, { label: "Investigating", value: "investigating" }, { label: "Resolved", value: "resolved" }]} value={urlState.state} onChange={(event) => setUrlState({ state: event.target.value })} />
        <Tabs value={urlState.view} onChange={(value) => setUrlState({ view: value })} items={[{ label: "Table", value: "table" }, { label: "Timeline", value: "timeline" }]} />
      </FilterBar>
      {urlState.view === "table" ? <DataTable items={filtered} columns={columns} rowKey={(item) => item.id} /> : <div className="grid gap-3">{filtered.map((incident) => <Card key={incident.id}>{incident.detectedAt.slice(0, 10)} · {incident.title}</Card>)}</div>}
    </div>
  );
}
