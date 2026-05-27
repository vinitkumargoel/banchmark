// file: src/pages/evidence/EvidencePage.tsx
import { useState, useMemo, useEffect, useRef } from "react";
import { format } from "date-fns";
import {
  ChevronLeft, ChevronRight, Calendar as CalendarIcon, List,
} from "lucide-react";
import clsx from "clsx";
import type { Evidence } from "../../types";
import { useEntitiesStore } from "../../stores/useEntitiesStore";
import { useUrlState } from "../../hooks/useUrlState";
import { useDebounce } from "../../hooks/useDebounce";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import type { BadgeVariant } from "../../components/ui/Badge";
import { Avatar } from "../../components/ui/Avatar";
import { FilterBar } from "../../components/ui/FilterBar";
import { DataTable, type Column } from "../../components/ui/DataTable";
import { EmptyState } from "../../components/ui/EmptyState";

const typeLabels: Record<string, string> = {
  screenshot: "Screenshot",
  configuration_export: "Config export",
  policy_doc: "Policy doc",
  log_sample: "Log sample",
  attestation: "Attestation",
  report: "Report",
  ticket: "Ticket",
};

const statusColors: Record<string, "success" | "warning" | "danger" | "info"> = {
  current: "success",
  expiring_soon: "warning",
  expired: "danger",
  missing: "info",
};

export default function EvidencePage() {
  const { getParam, setParam } = useUrlState();
  const viewMode = getParam("view") || "table";
  const searchParam = getParam("q");
  const statusFilter = getParam("status");
  const typeFilter = getParam("type");
  const frameworkFilter = getParam("fw");

  const [search, setSearch] = useState(searchParam);
  const debouncedSearch = useDebounce(search, 150);

  const evidence = useEntitiesStore((s) => s.evidence);
  const controls = useEntitiesStore((s) => s.controls);
  const people = useEntitiesStore((s) => s.people);

  const lastSynced = useRef(searchParam);
  useEffect(() => { if (debouncedSearch !== lastSynced.current) { lastSynced.current = debouncedSearch; setParam("q", debouncedSearch); } }, [debouncedSearch, setParam]);

  const filtered = useMemo(() => {
    let result = [...evidence];
    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase();
      result = result.filter((e) => e.name.toLowerCase().includes(q) || e.id.toLowerCase().includes(q));
    }
    if (statusFilter) result = result.filter((e) => statusFilter.split(",").includes(e.status));
    if (typeFilter) result = result.filter((e) => typeFilter.split(",").includes(e.type));
    if (frameworkFilter) {
      result = result.filter((e) =>
        e.controlIds.some((cid) => {
          const ctrl = controls.find((c) => c.id === cid);
          return ctrl?.frameworkRequirements.some((fr) => frameworkFilter.split(",").includes(fr.frameworkKey));
        })
      );
    }
    return result;
  }, [evidence, controls, debouncedSearch, statusFilter, typeFilter, frameworkFilter]);

  const columns: Column<Evidence>[] = [
    { key: "name", header: "Name", sortable: true, cell: (r) => <span className="text-[13px] font-medium text-text-primary">{r.name}</span> },
    { key: "type", header: "Type", cell: (r) => <span className="text-[12px] text-text-secondary">{typeLabels[r.type] ?? r.type}</span> },
    {
      key: "controls",
      header: "Controls",
      cell: (r) => (
        <div className="flex flex-wrap gap-0.5">
          {r.controlIds.slice(0, 3).map((cid) => (
            <Badge key={cid} variant="default" className="text-[10px]">{cid}</Badge>
          ))}
          {r.controlIds.length > 3 && <span className="text-[10px] text-text-tertiary">+{r.controlIds.length - 3}</span>}
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      cell: (r) => <Badge variant={(statusColors[r.status] ?? "info") as BadgeVariant}>{r.status.replace(/_/g, " ")}</Badge>,
    },
    { key: "collectedAt", header: "Collected", cell: (r) => <span className="text-[12px]">{format(new Date(r.collectedAt), "MMM d, yyyy")}</span> },
    { key: "nextDue", header: "Next Due", cell: (r) => <span className="text-[12px]">{format(new Date(r.nextDue), "MMM d, yyyy")}</span> },
    {
      key: "owner",
      header: "Owner",
      cell: (r) => {
        const p = people.find((pp) => pp.id === r.ownerId);
        return p ? <span className="flex items-center gap-1"><Avatar name={p.name} size="sm" /><span className="text-[12px]">{p.name}</span></span> : null;
      },
    },
    { key: "source", header: "Source", cell: (r) => <span className="text-[12px] text-text-secondary">{r.source}</span> },
  ];

  const filterChips = [
    ...(statusFilter ? [{ key: "status", label: "Status", value: statusFilter }] : []),
    ...(typeFilter ? [{ key: "type", label: "Type", value: typeFilter }] : []),
    ...(frameworkFilter ? [{ key: "fw", label: "Framework", value: frameworkFilter }] : []),
  ];

  const getEmptyMessage = () => {
    if (filterChips.length > 0) {
      const fw = frameworkFilter ? ` for ${frameworkFilter.toUpperCase()}` : "";
      const st = statusFilter === "expiring_soon" ? "expiring in the next 30 days" : statusFilter;
      return `No ${st || ""} evidence${fw}.`;
    }
    return "No evidence items found.";
  };

  // Calendar view state
  const [calYear, setCalYear] = useState(new Date().getFullYear());
  const [calMonth, setCalMonth] = useState(new Date().getMonth());

  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const firstDay = new Date(calYear, calMonth, 1).getDay();
  const calDays = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const evidenceByDay = useMemo(() => {
    const map: Record<number, Evidence[]> = {};
    for (const ev of filtered) {
      const d = new Date(ev.nextDue);
      if (d.getFullYear() === calYear && d.getMonth() === calMonth) {
        const day = d.getDate();
        if (!map[day]) map[day] = [];
        map[day]!.push(ev);
      }
    }
    return map;
  }, [filtered, calYear, calMonth]);

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-[24px] font-semibold text-text-primary">Evidence</h1>
        <div className="flex items-center gap-2">
          <Button size="sm" variant={viewMode === "table" ? "secondary" : "ghost"} onClick={() => setParam("view", "table")}>
            <List className="h-4 w-4" />
          </Button>
          <Button size="sm" variant={viewMode === "calendar" ? "secondary" : "ghost"} onClick={() => setParam("view", "calendar")}>
            <CalendarIcon className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <FilterBar
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search evidence…"
        chips={filterChips}
        onRemoveChip={(key) => setParam(key, "")}
        className="mb-4"
      />

      {filtered.length === 0 ? (
        <EmptyState title={getEmptyMessage()} description="Try adjusting your search or filters." />
      ) : viewMode === "calendar" ? (
        <div className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-surface overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-border-subtle">
            <Button size="sm" variant="ghost" onClick={() => {
              if (calMonth === 0) { setCalMonth(11); setCalYear(calYear - 1); }
              else setCalMonth(calMonth - 1);
            }}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-[15px] font-semibold text-text-primary">
              {format(new Date(calYear, calMonth), "MMMM yyyy")}
            </span>
            <Button size="sm" variant="ghost" onClick={() => {
              if (calMonth === 11) { setCalMonth(0); setCalYear(calYear + 1); }
              else setCalMonth(calMonth + 1);
            }}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="grid grid-cols-7 gap-px bg-border-subtle">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <div key={d} className="bg-bg-surface-2 px-2 py-1 text-[11px] font-medium uppercase tracking-[0.04em] text-text-tertiary">{d}</div>
            ))}
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`empty-${i}`} className="bg-bg-surface min-h-[80px]" />
            ))}
            {calDays.map((day) => {
              const items = evidenceByDay[day] ?? [];
              return (
                <div key={day} className={clsx("bg-bg-surface min-h-[80px] p-1", items.length > 0 && "bg-[var(--info-bg)]")}>
                  <div className="text-[12px] font-medium text-text-secondary mb-0.5">{day}</div>
                  <div className="space-y-0.5">
                    {items.slice(0, 3).map((ev) => (
                      <div key={ev.id} className="truncate text-[10px] text-text-secondary px-0.5">{ev.name}</div>
                    ))}
                    {items.length > 3 && <div className="text-[10px] text-text-tertiary">+{items.length - 3} more</div>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <DataTable columns={columns} data={filtered} keyExtractor={(e) => e.id} selectedIds={new Set()} onSelectionChange={() => {}} />
      )}
    </div>
  );
}
