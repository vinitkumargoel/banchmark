// file: src/pages/risks/RisksPage.tsx
import { useState, useMemo, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Plus, List, Grid3X3 } from "lucide-react";
import type { Risk } from "../../types";
import { useEntitiesStore } from "../../stores/useEntitiesStore";
import { useUrlState } from "../../hooks/useUrlState";
import { useDebounce } from "../../hooks/useDebounce";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import { Avatar } from "../../components/ui/Avatar";
import { FilterBar } from "../../components/ui/FilterBar";
import { DataTable, type Column } from "../../components/ui/DataTable";
import { EmptyState } from "../../components/ui/EmptyState";

const severityColors: Record<number, string> = {
  5: "var(--severity-critical)",
  4: "var(--severity-high)",
  3: "var(--severity-medium)",
  2: "var(--severity-low)",
  1: "var(--border)",
};

export default function RisksPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { getParam, setParam } = useUrlState({ defaults: { view: "table" } });

  const searchParam = getParam("q");
  const viewMode = getParam("view") || "table";
  const statusFilter = getParam("status");

  const [search, setSearch] = useState(searchParam);
  const debouncedSearch = useDebounce(search, 150);

  const risks = useEntitiesStore((s) => s.risks);
  const people = useEntitiesStore((s) => s.people);

  const lastSynced = useRef(searchParam);
  useEffect(() => { if (debouncedSearch !== lastSynced.current) { lastSynced.current = debouncedSearch; setParam("q", debouncedSearch); } }, [debouncedSearch, setParam]);

  const filtered = useMemo(() => {
    let result = [...risks];
    if (debouncedSearch) result = result.filter((r) => r.title.toLowerCase().includes(debouncedSearch.toLowerCase()));
    if (statusFilter) result = result.filter((r) => statusFilter.split(",").includes(r.status));
    return result;
  }, [risks, debouncedSearch, statusFilter]);

  const columns: Column<Risk>[] = [
    { key: "id", header: "ID", width: "100px", cell: (r) => <span className="mono text-[12px]">{r.id}</span> },
    { key: "title", header: "Title", cell: (r) => <span className="text-[13px] font-medium">{r.title}</span> },
    { key: "owner", header: "Owner", cell: (r) => { const p = people.find((pp) => pp.id === r.ownerId); return p ? <span className="flex items-center gap-1"><Avatar name={p.name} size="sm"/><span className="text-[12px]">{p.name}</span></span> : null; }},
    { key: "likelihood", header: "L", width: "40px", cell: (r) => <span className="text-[12px] tabular-nums">{r.likelihood}</span> },
    { key: "impact", header: "I", width: "40px", cell: (r) => <span className="text-[12px] tabular-nums">{r.impact}</span> },
    { key: "inherent", header: "Inherent", width: "70px", cell: (r) => <span className="text-[12px] tabular-nums">{r.inherentScore}</span> },
    { key: "residual", header: "Residual", width: "70px", cell: (r) => <span className="text-[12px] tabular-nums font-medium">{r.residualScore}</span> },
    { key: "treatment", header: "Treatment", cell: (r) => <Badge variant="default">{r.treatment.type}</Badge> },
    { key: "status", header: "Status", cell: (r) => <Badge>{r.status}</Badge> },
  ];

  // Heat map
  const heatMapData = useMemo(() => {
    const grid: Record<string, Risk[]> = {};
    for (let l = 1; l <= 5; l++) {
      for (let imp = 1; imp <= 5; imp++) {
        grid[`${l}-${imp}`] = [];
      }
    }
    for (const r of filtered) {
      grid[`${r.likelihood}-${r.impact}`]?.push(r);
    }
    return grid;
  }, [filtered]);

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-[24px] font-semibold text-text-primary">Risks</h1>
        <div className="flex items-center gap-2">
          <Button size="sm" variant={viewMode === "table" ? "secondary" : "ghost"} onClick={() => setParam("view", "table")}><List className="h-4 w-4"/></Button>
          <Button size="sm" variant={viewMode === "heatmap" ? "secondary" : "ghost"} onClick={() => setParam("view", "heatmap")}><Grid3X3 className="h-4 w-4"/></Button>
          <Button size="sm" onClick={() => navigate("/app/risks/new", { state: { backgroundLocation: location } })}><Plus className="h-4 w-4"/> New Risk</Button>
        </div>
      </div>

      <FilterBar
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search risks…"
        chips={[]}
        onRemoveChip={() => {}}
        className="mb-4"
      />

      {filtered.length === 0 ? (
        <EmptyState title="No risks found" description="Try adjusting your search." />
      ) : viewMode === "heatmap" ? (
        <div className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-surface p-4">
          <div className="text-[12px] font-medium text-text-tertiary mb-1">Impact →</div>
          <div className="grid grid-cols-5 gap-1">
            {Array.from({ length: 25 }).map((_, i) => {
              const l = Math.floor(i / 5) + 1;
              const imp = (i % 5) + 1;
              const items = heatMapData[`${l}-${imp}`] ?? [];
              return (
                <div
                  key={`${l}-${imp}`}
                  className="aspect-square rounded flex items-center justify-center text-[13px] font-semibold border"
                  style={{
                    backgroundColor: `color-mix(in srgb, var(--severity-critical), transparent ${100 - items.length * 20}%)`,
                    borderColor: severityColors[Math.max(l, imp)],
                    color: l > 3 || imp > 3 ? "white" : "var(--text-primary)",
                    minWidth: "60px",
                  }}
                >
                  {items.length}
                </div>
              );
            })}
          </div>
          <div className="mt-2 text-[11px] text-text-tertiary">Likelihood ↑</div>
        </div>
      ) : (
        <DataTable columns={columns} data={filtered} keyExtractor={(r) => r.id} selectedIds={new Set()} onSelectionChange={() => {}} />
      )}
    </div>
  );
}