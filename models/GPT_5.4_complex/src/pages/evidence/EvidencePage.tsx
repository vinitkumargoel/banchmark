import { CalendarDays } from "lucide-react";
import { DataTable, type DataColumn } from "@/components/composites/DataTable";
import { FilterBar } from "@/components/composites/FilterBar";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Tabs } from "@/components/ui/Tabs";
import { useUrlState } from "@/hooks/use-url-state";
import { DevRouteCrash } from "@/pages/shared/DevRouteCrash";
import { PageHeader } from "@/pages/shared/PageHeader";
import { useEntitiesStore } from "@/stores/entities-store";

export default function EvidencePage() {
  const evidence = Object.values(useEntitiesStore((state) => state.evidence));
  const [urlState, setUrlState] = useUrlState({ search: "", status: "", view: "table" });
  const filtered = evidence.filter((item) => item.name.toLowerCase().includes(urlState.search.toLowerCase())).filter((item) => (urlState.status ? item.status === urlState.status : true));
  const columns: DataColumn<(typeof evidence)[number]>[] = [
    { key: "name", label: "Name", render: (item) => item.name },
    { key: "type", label: "Type", render: (item) => item.type },
    { key: "controls", label: "Controls", render: (item) => item.controlIds.join(", ") },
    { key: "status", label: "Status", render: (item) => <Badge value={item.status} /> },
    { key: "last", label: "Last collected", render: (item) => item.lastCollected.slice(0, 10) },
    { key: "next", label: "Next due", render: (item) => item.nextDue.slice(0, 10) },
    { key: "source", label: "Source", render: (item) => item.source },
    { key: "owner", label: "Owner", render: (item) => item.ownerId },
  ];
  const grouped = filtered.reduce<Record<string, typeof filtered>>((accumulator, item) => {
    const date = item.nextDue.slice(0, 10);
    accumulator[date] = [...(accumulator[date] ?? []), item];
    return accumulator;
  }, {});

  return (
    <div className="page-shell grid gap-4">
      <DevRouteCrash />
      <PageHeader title="Evidence" />
      <FilterBar>
        <Input placeholder="Search evidence" value={urlState.search} onChange={(event) => setUrlState({ search: event.target.value })} />
        <Select options={[{ label: "All statuses", value: "" }, { label: "Current", value: "current" }, { label: "Expiring soon", value: "expiring_soon" }, { label: "Expired", value: "expired" }]} value={urlState.status} onChange={(event) => setUrlState({ status: event.target.value })} />
        <Tabs value={urlState.view} onChange={(value) => setUrlState({ view: value })} items={[{ label: "Table", value: "table" }, { label: "Calendar", value: "calendar" }]} />
      </FilterBar>
      {filtered.length === 0 ? (
        <EmptyState icon={CalendarDays} title="No expiring evidence in the selected view" body="Try adjusting the framework or status filters to widen the result set." />
      ) : urlState.view === "table" ? (
        <DataTable items={filtered} columns={columns} rowKey={(item) => item.id} />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {Object.entries(grouped).slice(0, 16).map(([date, items]) => (
            <div key={date} className="surface rounded-[var(--radius-card)] p-3">
              <div className="mb-2 text-sm font-semibold">{date}</div>
              <div className="grid gap-2">
                {items.slice(0, 4).map((item) => <div key={item.id} className="rounded-[var(--radius-control)] bg-[var(--bg-surface-2)] px-2 py-1 text-xs">{item.name}</div>)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
