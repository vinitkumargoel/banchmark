// file: src/pages/policies/PoliciesPage.tsx
import { useState, useEffect, useRef } from "react";
import { format } from "date-fns";
import type { Policy } from "../../types";
import { useEntitiesStore } from "../../stores/useEntitiesStore";
import { useUrlState } from "../../hooks/useUrlState";
import { useDebounce } from "../../hooks/useDebounce";
import { Badge } from "../../components/ui/Badge";
import { Avatar } from "../../components/ui/Avatar";
import { FilterBar } from "../../components/ui/FilterBar";
import { DataTable, type Column } from "../../components/ui/DataTable";
import { EmptyState } from "../../components/ui/EmptyState";

const stateColors: Record<string, "info" | "warning" | "success" | "danger"> = {
  draft: "info",
  in_review: "warning",
  approved: "info",
  published: "success",
  retired: "danger",
};

export default function PoliciesPage() {
  const { getParam, setParam } = useUrlState();
  const searchParam = getParam("q");
  const [search, setSearch] = useState(searchParam);
  const debouncedSearch = useDebounce(search, 150);

  const policies = useEntitiesStore((s) => s.policies);
  const people = useEntitiesStore((s) => s.people);

  const lastSynced = useRef(searchParam);
  useEffect(() => { if (debouncedSearch !== lastSynced.current) { lastSynced.current = debouncedSearch; setParam("q", debouncedSearch); } }, [debouncedSearch, setParam]);

  const filtered = policies.filter((p) => {
    if (!debouncedSearch) return true;
    return p.name.toLowerCase().includes(debouncedSearch.toLowerCase());
  });

  const columns: Column<Policy>[] = [
    { key: "name", header: "Policy", cell: (r) => <span className="text-[13px] font-medium">{r.name}</span> },
    { key: "category", header: "Category", cell: (r) => <span className="text-[12px]">{r.category}</span> },
    { key: "status", header: "Status", cell: (r) => <Badge variant={stateColors[r.status] as "info" | "warning" | "success" | "danger"}>{r.status.replace(/_/g, " ")}</Badge> },
    { key: "version", header: "Version", cell: (r) => <span className="text-[12px] tabular-nums">v{r.versions.length}</span> },
    { key: "owner", header: "Owner", cell: (r) => { const p = people.find((pp) => pp.id === r.ownerId); return p ? <span className="flex items-center gap-1"><Avatar name={p.name} size="sm"/><span className="text-[12px]">{p.name}</span></span> : null; }},
    { key: "updated", header: "Updated", cell: (r) => <span className="text-[12px]">{format(new Date(r.updatedAt), "MMM d, yyyy")}</span> },
  ];

  return (
    <div className="p-6">
      <h1 className="text-[24px] font-semibold text-text-primary mb-4">Policies</h1>
      <FilterBar searchValue={search} onSearchChange={setSearch} searchPlaceholder="Search policies…" chips={[]} onRemoveChip={() => {}} className="mb-4" />
      {filtered.length === 0 ? (
        <EmptyState title="No policies found" />
      ) : (
        <DataTable columns={columns} data={filtered} keyExtractor={(p) => p.id} selectedIds={new Set()} onSelectionChange={() => {}} />
      )}
    </div>
  );
}