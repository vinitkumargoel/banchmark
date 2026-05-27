import { useState, useRef, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Search, ArrowRight, Clock, Shield, AlertTriangle, Building2, FileText, ClipboardList, AlertOctagon } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { clsx } from "clsx";
import { useUiStore } from "../../stores/uiStore";
import { useEntitiesStore } from "../../stores/entitiesStore";
import { PEOPLE } from "../../data/people";

interface CommandItem {
  id: string;
  label: string;
  description?: string;
  icon: React.ReactNode;
  group: string;
  action: () => void;
}

const NAV_COMMANDS = [
  { id: "nav-overview", label: "Go to Overview", group: "Navigate", icon: <ArrowRight size={14} />, href: "/app/overview" },
  { id: "nav-controls", label: "Go to Controls", group: "Navigate", icon: <Shield size={14} />, href: "/app/controls" },
  { id: "nav-risks", label: "Go to Risks", group: "Navigate", icon: <AlertTriangle size={14} />, href: "/app/risks" },
  { id: "nav-vendors", label: "Go to Vendors", group: "Navigate", icon: <Building2 size={14} />, href: "/app/vendors" },
  { id: "nav-audits", label: "Go to Audits", group: "Navigate", icon: <ClipboardList size={14} />, href: "/app/audits" },
  { id: "nav-incidents", label: "Go to Incidents", group: "Navigate", icon: <AlertOctagon size={14} />, href: "/app/incidents" },
  { id: "nav-policies", label: "Go to Policies", group: "Navigate", icon: <FileText size={14} />, href: "/app/policies" },
  { id: "nav-reports", label: "Go to Reports", group: "Navigate", icon: <ArrowRight size={14} />, href: "/app/reports" },
  { id: "nav-settings", label: "Go to Settings", group: "Navigate", icon: <ArrowRight size={14} />, href: "/app/settings" },
];

export function CommandPalette() {
  const { commandPaletteOpen, closeCommandPalette, recentEntities } = useUiStore();
  const { controls, risks, vendors, incidents } = useEntitiesStore();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (commandPaletteOpen) {
      setQuery("");
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [commandPaletteOpen]);

  function close() {
    closeCommandPalette();
  }

  const allItems = useMemo((): CommandItem[] => {
    const nav: CommandItem[] = NAV_COMMANDS.map((c) => ({
      ...c,
      action: () => { navigate(c.href); close(); },
    }));

    if (!query) {
      const recent: CommandItem[] = recentEntities.slice(0, 5).map((r) => ({
        id: `recent-${r.entityId}`,
        label: r.label,
        description: `${r.entityType} · ${r.entityId}`,
        icon: <Clock size={14} />,
        group: "Recent",
        action: () => { navigate(r.href); close(); },
      }));
      return [...recent, ...nav];
    }

    const q = query.toLowerCase();

    const controlItems: CommandItem[] = controls
      .filter((c) => c.name.toLowerCase().includes(q) || c.id.toLowerCase().includes(q))
      .slice(0, 5)
      .map((c) => ({
        id: `ctl-${c.id}`,
        label: c.name,
        description: c.id,
        icon: <Shield size={14} />,
        group: "Controls",
        action: () => { navigate("/app/controls"); close(); },
      }));

    const riskItems: CommandItem[] = risks
      .filter((r) => r.title.toLowerCase().includes(q) || r.id.toLowerCase().includes(q))
      .slice(0, 5)
      .map((r) => ({
        id: `rsk-${r.id}`,
        label: r.title,
        description: r.id,
        icon: <AlertTriangle size={14} />,
        group: "Risks",
        action: () => { navigate("/app/risks"); close(); },
      }));

    const vendorItems: CommandItem[] = vendors
      .filter((v) => v.name.toLowerCase().includes(q) || v.category.toLowerCase().includes(q))
      .slice(0, 3)
      .map((v) => ({
        id: `vnd-${v.id}`,
        label: v.name,
        description: v.category,
        icon: <Building2 size={14} />,
        group: "Vendors",
        action: () => { navigate(`/app/vendors/${v.id}`); close(); },
      }));

    const incidentItems: CommandItem[] = incidents
      .filter((i) => i.title.toLowerCase().includes(q) || i.id.toLowerCase().includes(q))
      .slice(0, 3)
      .map((i) => ({
        id: `inc-${i.id}`,
        label: i.title,
        description: i.id,
        icon: <AlertOctagon size={14} />,
        group: "Incidents",
        action: () => { navigate(`/app/incidents/${i.id}`); close(); },
      }));

    const peopleItems: CommandItem[] = PEOPLE
      .filter((p) => p.name.toLowerCase().includes(q) || p.role.toLowerCase().includes(q))
      .slice(0, 3)
      .map((p) => ({
        id: `ppl-${p.id}`,
        label: p.name,
        description: p.role,
        icon: <ArrowRight size={14} />,
        group: "People",
        action: () => { navigate("/app/people"); close(); },
      }));

    const navFiltered = nav.filter((c) => c.label.toLowerCase().includes(q));

    return [...controlItems, ...riskItems, ...vendorItems, ...incidentItems, ...peopleItems, ...navFiltered];
  }, [query, controls, risks, vendors, incidents, recentEntities]);

  useEffect(() => { setActiveIndex(0); }, [query]);

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, allItems.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      const item = allItems[activeIndex];
      if (item) item.action();
    } else if (e.key === "Escape") {
      close();
    }
  }

  const groups = useMemo(() => {
    const g: Record<string, CommandItem[]> = {};
    for (const item of allItems) {
      if (!g[item.group]) g[item.group] = [];
      g[item.group]!.push(item);
    }
    return Object.entries(g);
  }, [allItems]);

  let flatIndex = 0;

  return (
    <AnimatePresence>
      {commandPaletteOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/40 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4 pointer-events-none">
            <motion.div
              className="w-full max-w-[560px] rounded-[8px] bg-[var(--bg-app)] border border-[var(--border)] shadow-xl pointer-events-auto flex flex-col overflow-hidden"
              initial={{ opacity: 0, scale: 0.95, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -8 }}
              transition={{ duration: 0.15 }}
            >
              {/* Input */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--border-subtle)]">
                <Search size={16} className="text-[var(--text-tertiary)] shrink-0" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Search controls, risks, vendors, pages..."
                  className="flex-1 bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] outline-none"
                  autoComplete="off"
                />
                <kbd className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--bg-surface-2)] border border-[var(--border)] text-[var(--text-tertiary)] font-mono">Esc</kbd>
              </div>

              {/* Results */}
              <div className="overflow-y-auto max-h-[400px] py-2">
                {allItems.length === 0 ? (
                  <p className="text-sm text-[var(--text-tertiary)] text-center py-8">No results found</p>
                ) : (
                  groups.map(([group, items]) => (
                    <div key={group}>
                      <p className="px-4 py-1.5 text-[10px] font-semibold text-[var(--text-tertiary)] uppercase tracking-wide">{group}</p>
                      {items.map((item) => {
                        const itemIndex = flatIndex++;
                        const isActive = itemIndex === activeIndex;
                        return (
                          <button
                            key={item.id}
                            onClick={item.action}
                            onMouseEnter={() => setActiveIndex(itemIndex)}
                            className={clsx(
                              "w-full flex items-center gap-3 px-4 py-2 text-left transition-colors",
                              isActive ? "bg-[var(--bg-surface-2)]" : "hover:bg-[var(--bg-surface-2)]"
                            )}
                          >
                            <span className="text-[var(--text-tertiary)] shrink-0">{item.icon}</span>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm text-[var(--text-primary)] truncate">{item.label}</p>
                              {item.description && (
                                <p className="text-[10px] text-[var(--text-tertiary)] truncate">{item.description}</p>
                              )}
                            </div>
                            {isActive && <ArrowRight size={12} className="text-[var(--text-tertiary)] shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  ))
                )}
              </div>

              {/* Footer */}
              <div className="px-4 py-2 border-t border-[var(--border-subtle)] flex items-center gap-3 text-[10px] text-[var(--text-tertiary)]">
                <span className="flex items-center gap-1"><kbd className="px-1 py-0.5 bg-[var(--bg-surface-2)] border border-[var(--border)] rounded font-mono">↑↓</kbd> Navigate</span>
                <span className="flex items-center gap-1"><kbd className="px-1 py-0.5 bg-[var(--bg-surface-2)] border border-[var(--border)] rounded font-mono">↵</kbd> Open</span>
                <span className="flex items-center gap-1"><kbd className="px-1 py-0.5 bg-[var(--bg-surface-2)] border border-[var(--border)] rounded font-mono">Esc</kbd> Close</span>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
