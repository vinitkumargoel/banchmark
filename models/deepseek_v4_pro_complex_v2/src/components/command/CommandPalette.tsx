// file: src/components/command/CommandPalette.tsx
import { useState, useMemo, useCallback, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Search, ArrowRight, Sun, Moon, FilePlus, ListTodo, Rows3 } from "lucide-react";
import { useUiStore } from "../../stores/useUiStore";
import { useEntitiesStore } from "../../stores/useEntitiesStore";
import { KbdHint } from "../ui/KbdHint";
import { ShortcutsHelp } from "./ShortcutsHelp";
import clsx from "clsx";

interface CommandItem {
  id: string;
  label: string;
  section: "recent" | "action" | "navigation" | "entity";
  searchText: string;
  icon?: React.ReactNode;
  href?: string;
  onSelect?: () => void;
  sublabel?: string;
}

export function CommandPalette() {
  const navigate = useNavigate();
  const open = useUiStore((s) => s.commandPaletteOpen);
  const setOpen = useUiStore((s) => s.setCommandPaletteOpen);
  const recentEntities = useUiStore((s) => s.recentEntities);
  const theme = useUiStore((s) => s.theme);
  const setTheme = useUiStore((s) => s.setTheme);
  const density = useUiStore((s) => s.density);
  const setDensity = useUiStore((s) => s.setDensity);
  const addRecentEntity = useUiStore((s) => s.addRecentEntity);

  const controls = useEntitiesStore((s) => s.controls);
  const risks = useEntitiesStore((s) => s.risks);
  const vendors = useEntitiesStore((s) => s.vendors);
  const tasks = useEntitiesStore((s) => s.tasks);

  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) { setQuery(""); setSelectedIndex(0); setShowShortcuts(false); setTimeout(() => inputRef.current?.focus(), 50); }
  }, [open]);

  const allItems = useMemo((): CommandItem[] => {
    const scope = query.startsWith(">") ? "action" : query.startsWith("#") ? "entity" : query.startsWith("/") ? "navigation" : null;
    const cleanQuery = scope ? query.slice(1).trim().toLowerCase() : query.toLowerCase();

    const actions: CommandItem[] = [
      { id: "new-control", label: "Create control", section: "action", searchText: "create control new", icon: <FilePlus className="h-4 w-4" />, onSelect: () => { setOpen(false); navigate("/app/controls/new"); } },
      { id: "new-risk", label: "Create risk", section: "action", searchText: "create risk new", icon: <FilePlus className="h-4 w-4" />, onSelect: () => { setOpen(false); navigate("/app/risks/new"); } },
      { id: "today-tasks", label: "Open today's tasks", section: "action", searchText: "today tasks open", icon: <ListTodo className="h-4 w-4" />, onSelect: () => { setOpen(false); navigate("/app/tasks"); } },
      { id: "toggle-theme", label: `Toggle theme (${theme})`, section: "action", searchText: "toggle theme dark light", icon: theme === "dark" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />, onSelect: () => setTheme(theme === "dark" ? "light" : theme === "light" ? "system" : "dark") },
      { id: "toggle-density", label: `Toggle density (${density})`, section: "action", searchText: "toggle density compact", icon: <Rows3 className="h-4 w-4" />, onSelect: () => setDensity(density === "comfortable" ? "compact" : "comfortable") },
    ];

    const nav: CommandItem[] = [
      { id: "nav-overview", label: "Overview", section: "navigation", searchText: "overview dashboard home", onSelect: () => { setOpen(false); navigate("/app"); } },
      { id: "nav-controls", label: "Controls", section: "navigation", searchText: "controls", onSelect: () => { setOpen(false); navigate("/app/controls"); } },
      { id: "nav-risks", label: "Risks", section: "navigation", searchText: "risks", onSelect: () => { setOpen(false); navigate("/app/risks"); } },
      { id: "nav-vendors", label: "Vendors", section: "navigation", searchText: "vendors", onSelect: () => { setOpen(false); navigate("/app/vendors"); } },
      { id: "nav-audits", label: "Audits", section: "navigation", searchText: "audits", onSelect: () => { setOpen(false); navigate("/app/audits"); } },
      { id: "nav-incidents", label: "Incidents", section: "navigation", searchText: "incidents", onSelect: () => { setOpen(false); navigate("/app/incidents"); } },
      { id: "nav-policies", label: "Policies", section: "navigation", searchText: "policies", onSelect: () => { setOpen(false); navigate("/app/policies"); } },
      { id: "nav-tasks", label: "Tasks", section: "navigation", searchText: "tasks", onSelect: () => { setOpen(false); navigate("/app/tasks"); } },
      { id: "nav-evidence", label: "Evidence", section: "navigation", searchText: "evidence", onSelect: () => { setOpen(false); navigate("/app/evidence"); } },
      { id: "nav-people", label: "People", section: "navigation", searchText: "people", onSelect: () => { setOpen(false); navigate("/app/people"); } },
      { id: "nav-frameworks", label: "Frameworks", section: "navigation", searchText: "frameworks", onSelect: () => { setOpen(false); navigate("/app/frameworks"); } },
      { id: "nav-trainings", label: "Trainings", section: "navigation", searchText: "trainings", onSelect: () => { setOpen(false); navigate("/app/trainings"); } },
      { id: "nav-reports", label: "Reports", section: "navigation", searchText: "reports", onSelect: () => { setOpen(false); navigate("/app/reports"); } },
      { id: "nav-settings", label: "Settings", section: "navigation", searchText: "settings", onSelect: () => { setOpen(false); navigate("/app/settings"); } },
    ];

    const entities: CommandItem[] = [
      ...controls.map((c) => ({ id: `ctrl-${c.id}`, label: c.name, section: "entity" as const, searchText: `${c.id} ${c.name} ${c.description}`, onSelect: () => { addRecentEntity({ id: c.id, type: "control", label: c.name, timestamp: new Date().toISOString() }); setOpen(false); navigate("/app/controls"); }, sublabel: c.id })),
      ...risks.map((r) => ({ id: `risk-${r.id}`, label: r.title, section: "entity" as const, searchText: `${r.id} ${r.title} ${r.description}`, onSelect: () => { addRecentEntity({ id: r.id, type: "risk", label: r.title, timestamp: new Date().toISOString() }); setOpen(false); navigate("/app/risks"); }, sublabel: r.id })),
      ...vendors.map((v) => ({ id: `vnd-${v.id}`, label: v.name, section: "entity" as const, searchText: `${v.id} ${v.name} ${v.category}`, onSelect: () => { addRecentEntity({ id: v.id, type: "vendor", label: v.name, timestamp: new Date().toISOString() }); setOpen(false); navigate(`/app/vendors/${v.id}`); }, sublabel: v.id })),
      ...tasks.map((t) => ({ id: `tsk-${t.id}`, label: t.title, section: "entity" as const, searchText: `${t.id} ${t.title}`, onSelect: () => { setOpen(false); navigate("/app/tasks"); }, sublabel: t.id })),
    ];

    const recent: CommandItem[] = recentEntities.slice(0, 5).map((re) => ({
      id: `recent-${re.id}`, label: re.label, section: "recent" as const, searchText: `${re.id} ${re.label} ${re.type}`,
      onSelect: () => { setOpen(false); navigate(re.type === "control" ? "/app/controls" : re.type === "risk" ? "/app/risks" : `/app/vendors/${re.id}`); },
      sublabel: re.type,
    }));

    const all = [...recent, ...actions, ...nav, ...entities];
    if (!cleanQuery && !scope) return all.filter((i) => i.section !== "entity");
    if (scope) return all.filter((i) => i.section === scope && fuzzyMatch(cleanQuery, i.searchText));
    return all.filter((i) => fuzzyMatch(cleanQuery, i.searchText));
  }, [query, recentEntities, controls, risks, vendors, tasks]);

  const grouped = useMemo(() => {
    const sections: Record<string, CommandItem[]> = {};
    for (const item of allItems) { if (!sections[item.section]) sections[item.section] = []; sections[item.section]?.push(item); }
    return sections;
  }, [allItems]);

  useEffect(() => { setSelectedIndex(0); }, [query]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setSelectedIndex((i) => Math.min(i + 1, allItems.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setSelectedIndex((i) => Math.max(i - 1, 0)); }
    else if (e.key === "Enter") { e.preventDefault(); const item = allItems[selectedIndex]; if (item) { setOpen(false); item.onSelect?.(); } }
    else if (e.key === "Escape") { e.preventDefault(); showShortcuts ? setShowShortcuts(false) : setOpen(false); }
  }, [allItems, selectedIndex, setOpen, showShortcuts]);

  useEffect(() => {
    const el = listRef.current?.querySelector(`[data-index="${selectedIndex}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [selectedIndex]);

  if (!open) return null;

  const sectionLabels: Record<string, string> = { recent: "Recent", action: "Quick Actions", navigation: "Navigation", entity: "Entities" };

  if (showShortcuts) return <ShortcutsHelp onClose={() => setOpen(false)} />;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]">
      <div className="fixed inset-0 bg-black/40" onClick={() => setOpen(false)} />
      <div className="relative w-full max-w-lg bg-bg-surface rounded-[var(--radius-dialog)] border border-border shadow-overlay overflow-hidden" role="dialog" aria-label="Command palette">
        <div className="flex items-center gap-2 px-4 py-3 border-b border-border-subtle">
          <Search className="h-4 w-4 text-text-tertiary flex-shrink-0" />
          <input ref={inputRef} type="text" value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={handleKeyDown} placeholder="Search controls, risks, vendors…" className="flex-1 bg-transparent border-none outline-none text-[14px] text-text-primary placeholder:text-text-tertiary" />
          <button onClick={() => setShowShortcuts(true)} className="p-1 text-text-tertiary hover:text-text-secondary" title="Keyboard shortcuts"><KbdHint keys={["?"]} /></button>
          <button onClick={() => setOpen(false)} className="p-1 text-text-tertiary hover:text-text-secondary text-[13px]">Esc</button>
        </div>
        {!query && (
          <div className="px-4 py-1.5 text-[11px] text-text-tertiary flex gap-3">
            <span>Type <code className="bg-bg-surface-2 px-1 rounded">{">"}</code> for actions</span>
            <span><code className="bg-bg-surface-2 px-1 rounded">#</code> for entities</span>
            <span><code className="bg-bg-surface-2 px-1 rounded">/</code> for navigation</span>
          </div>
        )}
        <div ref={listRef} className="max-h-[320px] overflow-y-auto p-2">
          {allItems.length === 0 ? (
            <div className="py-8 text-center text-[13px] text-text-tertiary">No results found</div>
          ) : Object.entries(grouped).map(([section, items]) => {
            if (items.length === 0) return null;
            const startIndex = allItems.indexOf(items[0]!);
            return (
              <div key={section}>
                <div className="text-[11px] font-medium uppercase tracking-[0.06em] text-text-tertiary px-3 py-1.5">{sectionLabels[section] ?? section}</div>
                {items.map((item, i) => {
                  const gi = startIndex + i;
                  return (
                    <button key={item.id} data-index={gi} className={clsx("w-full flex items-center gap-3 px-3 py-2 rounded-[var(--radius-input)] text-left transition-colors", selectedIndex === gi && "bg-[var(--accent-bg)]")}
                      onClick={() => { setOpen(false); item.onSelect?.(); }} onMouseEnter={() => setSelectedIndex(gi)}>
                      {item.icon && <span className="text-text-tertiary flex-shrink-0">{item.icon}</span>}
                      <div className="flex-1 min-w-0">
                        <div className="text-[13px] text-text-primary truncate">{item.label}</div>
                        {item.sublabel && <div className="text-[11px] text-text-tertiary">{item.sublabel}</div>}
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 text-text-tertiary flex-shrink-0" />
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function fuzzyMatch(query: string, text: string): boolean {
  const q = query.toLowerCase();
  const t = text.toLowerCase();
  if (t.includes(q)) return true;
  const tokens = t.split(/\s+/);
  if (tokens.some((tok) => tok.startsWith(q))) return true;
  let qi = 0;
  for (let ti = 0; ti < t.length && qi < q.length; ti++) {
    if (t[ti] === q[qi]) qi++;
  }
  return qi === q.length;
}
