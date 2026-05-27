// file: src/pages/vendors/VendorsPage.tsx
import { useState, useMemo, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, LayoutGrid, List } from "lucide-react";
import clsx from "clsx";
import type { Vendor } from "../../types";
import { useEntitiesStore } from "../../stores/useEntitiesStore";
import { useUrlState } from "../../hooks/useUrlState";
import { useDebounce } from "../../hooks/useDebounce";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import { Card } from "../../components/ui/Card";
import { Avatar } from "../../components/ui/Avatar";
import { FilterBar } from "../../components/ui/FilterBar";
import { DataTable, type Column } from "../../components/ui/DataTable";
import { Progress } from "../../components/ui/Progress";
import { EmptyState } from "../../components/ui/EmptyState";

const tierColors: Record<string, "danger" | "warning" | "info" | "neutral"> = {
  critical: "danger",
  high: "warning",
  medium: "info",
  low: "neutral",
};

export default function VendorsPage() {
  const navigate = useNavigate();
  const { getParam, setParam } = useUrlState({ defaults: { view: "grid" } });
  const searchParam = getParam("q");
  const viewMode = getParam("view") || "grid";
  const [search, setSearch] = useState(searchParam);
  const debouncedSearch = useDebounce(search, 150);

  const vendors = useEntitiesStore((s) => s.vendors);
  const people = useEntitiesStore((s) => s.people);

  const lastSynced = useRef(searchParam);
  useEffect(() => { if (debouncedSearch !== lastSynced.current) { lastSynced.current = debouncedSearch; setParam("q", debouncedSearch); } }, [debouncedSearch, setParam]);

  const filtered = useMemo(() => {
    let result = [...vendors];
    if (debouncedSearch) result = result.filter((v) => v.name.toLowerCase().includes(debouncedSearch.toLowerCase()));
    return result;
  }, [vendors, debouncedSearch]);

  const columns: Column<Vendor>[] = [
    { key: "name", header: "Vendor", cell: (r) => <span className="text-[13px] font-medium">{r.name}</span> },
    { key: "category", header: "Category", cell: (r) => <span className="text-[12px]">{r.category}</span> },
    { key: "tier", header: "Tier", cell: (r) => <Badge variant={tierColors[r.tier] as "danger" | "warning" | "info" | "default"}>{r.tier}</Badge> },
    { key: "spend", header: "Monthly", cell: (r) => <span className="text-[12px] tabular-nums">${r.monthlySpend.toLocaleString()}</span> },
    { key: "renewal", header: "Renewal", cell: (r) => {
      const days = Math.ceil((new Date(r.contracts[0]?.endDate ?? "").getTime() - Date.now()) / 86400000);
      return <span className={clsx("text-[12px] tabular-nums", days < 30 && "text-[var(--warning-fg)] font-medium")}>Renews in {days} days</span>;
    }},
    { key: "owner", header: "Owner", cell: (r) => { const p = people.find((pp) => pp.id === r.ownerId); return p ? <span className="flex items-center gap-1"><Avatar name={p.name} size="sm"/><span className="text-[12px]">{p.name}</span></span> : null; }},
    { key: "questionnaire", header: "Questionnaire", cell: (r) => <div className="flex items-center gap-2"><Progress value={r.questionnaireCompletion} size="sm" className="w-20" color={r.questionnaireCompletion > 80 ? "success" : "warning"} /><span className="text-[11px] tabular-nums">{r.questionnaireCompletion}%</span></div> },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-[24px] font-semibold text-text-primary">Vendors</h1>
        <div className="flex items-center gap-2">
          <Button size="sm" variant={viewMode === "grid" ? "secondary" : "ghost"} onClick={() => setParam("view", "grid")}><LayoutGrid className="h-4 w-4"/></Button>
          <Button size="sm" variant={viewMode === "table" ? "secondary" : "ghost"} onClick={() => setParam("view", "table")}><List className="h-4 w-4"/></Button>
          <Button size="sm"><Plus className="h-4 w-4"/> Add Vendor</Button>
        </div>
      </div>

      <FilterBar searchValue={search} onSearchChange={setSearch} searchPlaceholder="Search vendors…" chips={[]} onRemoveChip={() => {}} className="mb-4" />

      {filtered.length === 0 ? (
        <EmptyState title="No vendors found" />
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.map((v) => {
            const p = people.find((pp) => pp.id === v.ownerId);
            return (
              <button key={v.id} onClick={() => navigate(`/app/vendors/${v.id}`)} className="text-left">
                <Card className="hover:border-border cursor-pointer transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-[15px] font-semibold">{v.name}</h3>
                    <Badge variant={tierColors[v.tier] as "danger" | "warning" | "info" | "default"}>{v.tier}</Badge>
                  </div>
                  <div className="text-[12px] text-text-tertiary mb-1">{v.category}</div>
                  <div className="text-[12px] font-medium tabular-nums mb-2">${v.monthlySpend.toLocaleString()}/mo</div>
                  <Progress value={v.questionnaireCompletion} size="sm" className="mb-2" />
                  {p && <span className="flex items-center gap-1.5 mt-2"><Avatar name={p.name} size="sm"/><span className="text-[12px] text-text-secondary">{p.name}</span></span>}
                </Card>
              </button>
            );
          })}
        </div>
      ) : (
        <DataTable columns={columns} data={filtered} keyExtractor={(v) => v.id} selectedIds={new Set()} onSelectionChange={() => {}} />
      )}
    </div>
  );
}