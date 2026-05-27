import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";
import { fuzzyRank } from "../../hooks/useFuzzyMatch";
import { useEntitiesStore } from "../../stores/entities";
import { useUiStore } from "../../stores/ui";
import { Dialog, Input } from "../ui";
import { navItems } from "../layout/nav";

type Item = { id: string; label: string; scope: "action" | "entity" | "nav"; run: () => void };

export function CommandPalette() {
  const open = useUiStore((state) => state.commandPaletteOpen);
  const setOpen = useUiStore((state) => state.setCommandPaletteOpen);
  const recent = useUiStore((state) => state.recentEntities);
  const addRecent = useUiStore((state) => state.addRecentEntity);
  const addHistory = useUiStore((state) => state.addSearchHistory);
  const setLast = useUiStore((state) => state.setLastSelection);
  const toggleDensity = useUiStore((state) => state.toggleDensity);
  const setTheme = useUiStore((state) => state.setTheme);
  const controls = useEntitiesStore(useShallow((state) => Object.values(state.controls).slice(0, 30)));
  const risks = useEntitiesStore(useShallow((state) => Object.values(state.risks).slice(0, 20)));
  const vendors = useEntitiesStore(useShallow((state) => Object.values(state.vendors)));
  const people = useEntitiesStore(useShallow((state) => Object.values(state.people)));
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const navigate = useNavigate();

  const items = useMemo<Item[]>(() => {
    const close = () => setOpen(false);
    const actions: Item[] = [
      { id: "create-control", label: "Create control", scope: "action", run: () => { navigate("/app/controls/new"); close(); } },
      { id: "create-risk", label: "Create risk", scope: "action", run: () => { navigate("/app/risks/new"); close(); } },
      { id: "today-tasks", label: "Open today's tasks", scope: "action", run: () => { navigate("/app/tasks"); close(); } },
      { id: "theme", label: "Toggle theme", scope: "action", run: () => { setTheme("dark"); close(); } },
      { id: "density", label: "Toggle density", scope: "action", run: () => { toggleDensity(); close(); } },
    ];
    const nav = navItems.map((item) => ({ id: item.path, label: item.label, scope: "nav" as const, run: () => { navigate(item.path); close(); } }));
    const entityItems = [
      ...controls.map((control) => ({ id: control.id, label: `${control.id} ${control.name}`, scope: "entity" as const, run: () => { addRecent({ id: control.id, type: "control", label: control.name, path: `/app/controls?drawer=control:${control.id}` }); navigate(`/app/controls?drawer=control:${control.id}`); close(); } })),
      ...risks.map((risk) => ({ id: risk.id, label: `${risk.id} ${risk.title}`, scope: "entity" as const, run: () => { addRecent({ id: risk.id, type: "risk", label: risk.title, path: `/app/risks?drawer=risk:${risk.id}` }); navigate(`/app/risks?drawer=risk:${risk.id}`); close(); } })),
      ...vendors.map((vendor) => ({ id: vendor.id, label: vendor.name, scope: "entity" as const, run: () => { addRecent({ id: vendor.id, type: "vendor", label: vendor.name, path: `/app/vendors/${vendor.id}` }); navigate(`/app/vendors/${vendor.id}`); close(); } })),
      ...people.map((person) => ({ id: person.id, label: person.name, scope: "entity" as const, run: () => { navigate(`/app/people?drawer=person:${person.id}`); close(); } })),
    ];
    return [...actions, ...nav, ...entityItems];
  }, [addRecent, controls, navigate, people, risks, setOpen, setTheme, toggleDensity, vendors]);

  const scoped = scopeItems(items, query);
  const results = query.trim() ? fuzzyRank(scoped.items, scoped.query, (item) => item.label).slice(0, 9).map((rank) => rank.item) : defaultItems(items, recent);
  const run = (item: Item) => {
    addHistory(query);
    setLast(item.id);
    item.run();
  };

  return (
    <Dialog open={open} title="Search or jump to..." onClose={() => setOpen(false)} width="max-w-2xl">
      <Input autoFocus placeholder="Search or jump to...  > actions, # entities, / navigation" value={query} onChange={(event) => { setQuery(event.target.value); setActive(0); }} onKeyDown={(event) => {
        if (event.key === "ArrowDown") setActive((value) => Math.min(value + 1, results.length - 1));
        if (event.key === "ArrowUp") setActive((value) => Math.max(value - 1, 0));
        if (event.key === "Enter" && results[active]) run(results[active]);
        if ((event.metaKey || event.ctrlKey) && /^[1-9]$/.test(event.key)) {
          const item = results[Number(event.key) - 1];
          if (item) run(item);
        }
      }} />
      <div className="mt-3 grid gap-1">
        {results.map((item, index) => (
          <button key={item.id} type="button" onClick={() => run(item)} className={`flex items-center justify-between rounded-md px-3 py-2 text-left text-sm ${index === active ? "bg-[var(--bg-surface-2)]" : ""}`}>
            <span>{item.label}</span><span className="text-xs text-[var(--text-tertiary)]">{item.scope}</span>
          </button>
        ))}
      </div>
    </Dialog>
  );
}

function scopeItems(items: Item[], query: string): { items: Item[]; query: string } {
  if (query.startsWith(">")) return { items: items.filter((item) => item.scope === "action"), query: query.slice(1) };
  if (query.startsWith("#")) return { items: items.filter((item) => item.scope === "entity"), query: query.slice(1) };
  if (query.startsWith("/")) return { items: items.filter((item) => item.scope === "nav"), query: query.slice(1) };
  return { items, query };
}

function defaultItems(items: Item[], recent: { id: string; label: string; path: string }[]): Item[] {
  const recents = recent.map((entity) => items.find((item) => item.id === entity.id)).filter((item): item is Item => Boolean(item));
  return [...recents, ...items.filter((item) => item.scope === "action").slice(0, 5), ...items.filter((item) => item.scope === "nav")];
}
