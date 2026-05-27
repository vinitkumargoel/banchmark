import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Calendar, List, FileText, ClipboardCheck } from "lucide-react";
import { useEvidence, usePeople } from "../stores/entities-store";
import { DataTable, type Column } from "../components/ui/DataTable";
import { FilterBar } from "../components/ui/FilterBar";
import { Badge } from "../components/ui/Badge";
import { Avatar } from "../components/ui/Avatar";
import { StatusDot } from "../components/ui/StatusDot";
import { EmptyState } from "../components/ui/EmptyState";
import { getEvidenceStatusColor, type Evidence, type EvidenceStatus } from "../types";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, getDay } from "date-fns";

const statusLabels: Record<EvidenceStatus, string> = { current: "Current", expiring_soon: "Expiring Soon", expired: "Expired", missing: "Missing" };

export default function EvidencePage() {
  const evidenceRecord = useEvidence();
  const peopleRecord = usePeople();
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") ?? "";
  const viewMode = searchParams.get("view") ?? "table";
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const evidence = useMemo(() => Object.values(evidenceRecord), [evidenceRecord]);
  const people = useMemo(() => Object.values(peopleRecord), [peopleRecord]);

  const personMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const p of people) map[p.id] = p.name;
    return map;
  }, [people]);

  const filteredEvidence = useMemo(() => {
    if (!search) return evidence;
    const q = search.toLowerCase();
    return evidence.filter((e) => e.name.toLowerCase().includes(q) || e.id.toLowerCase().includes(q));
  }, [evidence, search]);

  const handleSearchChange = (value: string) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (value) next.set("search", value); else next.delete("search");
      return next;
    }, { replace: true });
  };

  const columns: Column<Evidence>[] = [
    { id: "name", header: "Name", accessor: (row) => <div className="flex items-center gap-2"><FileText className="w-4 h-4 text-[var(--text-tertiary)] shrink-0" /><span className="font-medium text-[var(--text-primary)] truncate">{row.name}</span></div> },
    { id: "type", header: "Type", accessor: (row) => <Badge variant="outline">{row.type.replace("_", " ")}</Badge>, width: "120px" },
    { id: "controls", header: "Controls", accessor: (row) => <div className="flex flex-wrap gap-1">{row.controlIds.slice(0, 2).map((id) => <Badge key={id} variant="outline" className="text-[10px] font-mono">{id}</Badge>)}{row.controlIds.length > 2 && <Badge variant="outline" className="text-[10px]">+{row.controlIds.length - 2}</Badge>}</div>, width: "160px" },
    { id: "status", header: "Status", accessor: (row) => <Badge variant={getEvidenceStatusColor(row.status)}><StatusDot color={getEvidenceStatusColor(row.status)} />{statusLabels[row.status]}</Badge>, width: "120px" },
    { id: "lastCollected", header: "Last Collected", accessor: (row) => <span className="text-xs text-[var(--text-secondary)] tabular-nums">{format(new Date(row.lastCollected), "MMM d, yyyy")}</span>, width: "120px" },
    { id: "nextDue", header: "Next Due", accessor: (row) => <span className="text-xs text-[var(--text-secondary)] tabular-nums">{format(new Date(row.nextDue), "MMM d, yyyy")}</span>, width: "120px" },
    { id: "owner", header: "Owner", accessor: (row) => <div className="flex items-center gap-2"><Avatar name={personMap[row.ownerId] ?? "Unknown"} size="sm" /><span className="text-xs text-[var(--text-secondary)] truncate">{personMap[row.ownerId] ?? "Unknown"}</span></div>, width: "140px" },
    { id: "source", header: "Source", accessor: (row) => <span className="text-xs text-[var(--text-tertiary)]">{row.source}</span>, width: "100px" },
  ];

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });
  const startDayOfWeek = getDay(monthStart);

  const evidenceByDate = useMemo(() => {
    const map: Record<string, Evidence[]> = {};
    for (const ev of filteredEvidence) {
      const dateKey = format(new Date(ev.nextDue), "yyyy-MM-dd");
      map[dateKey] = [...(map[dateKey] ?? []), ev];
    }
    return map;
  }, [filteredEvidence]);

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between"><h1 className="text-xl font-semibold text-[var(--text-primary)]">Evidence</h1></div>
      <FilterBar searchValue={search} onSearchChange={handleSearchChange} searchPlaceholder="Search evidence…">
        <div className="flex items-center gap-1 ml-auto">
          <button onClick={() => setSearchParams((prev) => { const n = new URLSearchParams(prev); n.set("view", "table"); return n; }, { replace: true })} className={`p-1.5 rounded ${viewMode === "table" ? "bg-[var(--bg-surface-2)] text-[var(--text-primary)]" : "text-[var(--text-tertiary)]"}`}><List className="w-4 h-4" /></button>
          <button onClick={() => setSearchParams((prev) => { const n = new URLSearchParams(prev); n.set("view", "calendar"); return n; }, { replace: true })} className={`p-1.5 rounded ${viewMode === "calendar" ? "bg-[var(--bg-surface-2)] text-[var(--text-primary)]" : "text-[var(--text-tertiary)]"}`}><Calendar className="w-4 h-4" /></button>
        </div>
      </FilterBar>
      {viewMode === "table" ? (
        <DataTable columns={columns} data={filteredEvidence} getRowId={(row) => row.id} emptyState={<EmptyState icon={ClipboardCheck} title="No evidence found" description="Try adjusting your filters or search terms." />} />
      ) : (
        <div className="border border-[var(--border-subtle)] rounded-[var(--radius-card)] overflow-hidden">
          <div className="flex items-center justify-between p-3 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <button onClick={() => setCurrentMonth(new Date(currentMonth.setMonth(currentMonth.getMonth() - 1)))} className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]">← Prev</button>
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">{format(currentMonth, "MMMM yyyy")}</h3>
            <button onClick={() => setCurrentMonth(new Date(currentMonth.setMonth(currentMonth.getMonth() + 1)))} className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]">Next →</button>
          </div>
          <div className="grid grid-cols-7 border-b border-[var(--border-subtle)]">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => <div key={day} className="px-2 py-1.5 text-xs font-medium text-[var(--text-tertiary)] text-center bg-[var(--bg-surface-2)]">{day}</div>)}
          </div>
          <div className="grid grid-cols-7">
            {Array.from({ length: startDayOfWeek }).map((_, i) => <div key={`empty-${i}`} className="h-24 border-b border-r border-[var(--border-subtle)] bg-[var(--bg-surface)]" />)}
            {days.map((day) => {
              const dateKey = format(day, "yyyy-MM-dd");
              const dayEvidence = evidenceByDate[dateKey] ?? [];
              return (
                <div key={dateKey} className="h-24 border-b border-r border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 overflow-hidden">
                  <p className="text-xs font-medium text-[var(--text-secondary)] mb-1">{format(day, "d")}</p>
                  {dayEvidence.slice(0, 3).map((ev) => <div key={ev.id} className="text-[10px] px-1 py-0.5 mb-0.5 rounded bg-[var(--bg-surface-2)] text-[var(--text-primary)] truncate">{ev.name}</div>)}
                  {dayEvidence.length > 3 && <p className="text-[10px] text-[var(--text-tertiary)]">+{dayEvidence.length - 3} more</p>}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
