import { useMemo } from "react";
import { format } from "date-fns";
import { DataTable, EmptyState, FilterBar, Select, Tabs } from "../../components/ui";
import { FrameworkChips, StatusBadge } from "../../components/grc";
import { useDebouncedValue, useUrlState } from "../../hooks";
import { useEntitiesStore } from "../../stores";

export function EvidencePage() {
  const [url, setUrl] = useUrlState({ q: "", status: "", owner: "", view: "table" });
  const evidenceMap = useEntitiesStore((state) => state.evidence);
  const controls = useEntitiesStore((state) => state.controls);
  const people = useEntitiesStore((state) => state.people);
  const evidence = useMemo(() => Object.values(evidenceMap), [evidenceMap]);
  const query = useDebouncedValue(String(url.q || ""), 150);
  const filtered = useMemo(
    () =>
      evidence.filter((item) => {
        const matchQ = item.name.toLowerCase().includes(query.toLowerCase());
        const matchStatus = !url.status || item.status === url.status;
        const matchOwner = !url.owner || item.ownerId === url.owner;
        return matchQ && matchStatus && matchOwner;
      }),
    [evidence, query, url.owner, url.status]
  );
  const columns = [
    { key: "name", label: "Name", sortable: true, sortValue: (row: (typeof filtered)[number]) => row.name, render: (row: (typeof filtered)[number]) => row.name },
    { key: "type", label: "Type", sortable: true, sortValue: (row: (typeof filtered)[number]) => row.type, render: (row: (typeof filtered)[number]) => row.type },
    {
      key: "controls",
      label: "Controls",
      render: (row: (typeof filtered)[number]) => <FrameworkChips values={row.controlIds.map((id) => controls[id]?.code ?? id)} />
    },
    { key: "status", label: "Status", render: (row: (typeof filtered)[number]) => <StatusBadge status={row.status} /> },
    { key: "last", label: "Last collected", render: (row: (typeof filtered)[number]) => format(new Date(row.lastCollectedAt), "yyyy-MM-dd") },
    { key: "next", label: "Next due", render: (row: (typeof filtered)[number]) => format(new Date(row.nextDueAt), "yyyy-MM-dd") },
    { key: "owner", label: "Owner", render: (row: (typeof filtered)[number]) => people[row.ownerId]?.name ?? "Unknown" },
    { key: "source", label: "Source", render: (row: (typeof filtered)[number]) => row.source }
  ];
  const days = useMemo(() => {
    return filtered.reduce<Record<string, typeof filtered>>((acc, item) => {
      const day = item.nextDueAt.slice(0, 10);
      acc[day] = [...(acc[day] ?? []), item];
      return acc;
    }, {});
  }, [filtered]);
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-semibold">Evidence</h1>
      <FilterBar
        search={String(url.q || "")}
        onSearch={(value) => setUrl({ q: value })}
        filters={
          <>
            <Select value={String(url.status || "")} onChange={(event) => setUrl({ status: event.target.value })}>
              <option value="">All statuses</option>
              <option value="current">Current</option>
              <option value="expiring_soon">Expiring soon</option>
              <option value="expired">Expired</option>
            </Select>
            <Select value={String(url.owner || "")} onChange={(event) => setUrl({ owner: event.target.value })}>
              <option value="">All owners</option>
              {Object.values(people).map((person) => (
                <option key={person.id} value={person.id}>
                  {person.name}
                </option>
              ))}
            </Select>
          </>
        }
        actions={
          <Tabs value={String(url.view || "table")} onChange={(view) => setUrl({ view })} tabs={[{ key: "table", label: "Table" }, { key: "calendar", label: "Calendar" }]} />
        }
      />
      {filtered.length === 0 ? (
        <EmptyState
          title="No evidence in this filtered view"
          body="No expiring evidence in the next 30 days for the selected filters."
        />
      ) : String(url.view || "table") === "table" ? (
        <DataTable rows={filtered} columns={columns} selected={[]} onSelectedChange={() => undefined} />
      ) : (
        <div className="grid gap-2 md:grid-cols-4">
          {Object.entries(days).slice(0, 28).map(([day, items]) => (
            <div key={day} className="rounded-[8px] border border-[var(--border-subtle)] p-2">
              <div className="mb-1 text-xs font-semibold">{day}</div>
              <div className="space-y-1">
                {items.map((item) => (
                  <div key={item.id} className="rounded-[4px] border border-[var(--border)] px-1 py-0.5 text-xs">
                    {item.name}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
