import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fuzzyRank } from "../../hooks";
import { useEntitiesStore, useUiStore } from "../../stores";
import { Dialog, KbdHint } from "../ui";

interface PaletteItem {
  id: string;
  kind: "action" | "entity" | "nav";
  label: string;
  description: string;
  run: () => void;
}

const navItems: Array<{ path: string; label: string }> = [
  { path: "/app", label: "Overview" },
  { path: "/app/controls", label: "Controls" },
  { path: "/app/risks", label: "Risks" },
  { path: "/app/vendors", label: "Vendors" },
  { path: "/app/audits", label: "Audits" },
  { path: "/app/incidents", label: "Incidents" },
  { path: "/app/policies", label: "Policies" },
  { path: "/app/settings", label: "Settings" }
];

export function CommandPalette() {
  const navigate = useNavigate();
  const open = useUiStore((state) => state.commandPaletteOpen);
  const setOpen = useUiStore((state) => state.setCommandPaletteOpen);
  const recentEntities = useUiStore((state) => state.recentEntities);
  const addSearchHistory = useUiStore((state) => state.addSearchHistory);
  const addRecentEntity = useUiStore((state) => state.addRecentEntity);
  const setLastSelection = useUiStore((state) => state.setLastSelection);
  const setTheme = useUiStore((state) => state.setTheme);
  const toggleDensity = useUiStore((state) => state.toggleDensity);
  const controlsMap = useEntitiesStore((state) => state.controls);
  const risksMap = useEntitiesStore((state) => state.risks);
  const vendorsMap = useEntitiesStore((state) => state.vendors);
  const controls = useMemo(() => Object.values(controlsMap).slice(0, 60), [controlsMap]);
  const risks = useMemo(() => Object.values(risksMap), [risksMap]);
  const vendors = useMemo(() => Object.values(vendorsMap), [vendorsMap]);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const items = useMemo<PaletteItem[]>(() => {
    const entities: PaletteItem[] = [
      ...controls.map((item) => ({
        id: item.id,
        kind: "entity" as const,
        label: item.name,
        description: item.id,
        run: () => navigate(`/app/controls?drawer=control:${item.id}`)
      })),
      ...risks.map((item) => ({
        id: item.id,
        kind: "entity" as const,
        label: item.title,
        description: item.id,
        run: () => navigate(`/app/risks?drawer=risk:${item.id}`)
      })),
      ...vendors.map((item) => ({
        id: item.id,
        kind: "entity" as const,
        label: item.name,
        description: item.id,
        run: () => navigate(`/app/vendors/${item.id}`)
      }))
    ];
    const actions: PaletteItem[] = [
      { id: "create-control", kind: "action", label: "Create control", description: "Open control modal", run: () => navigate("/app/controls/new") },
      { id: "create-risk", kind: "action", label: "Create risk", description: "Open risk wizard", run: () => navigate("/app/risks/new") },
      { id: "today-tasks", kind: "action", label: "Open today's tasks", description: "Go to tasks", run: () => navigate("/app/tasks") },
      { id: "toggle-theme", kind: "action", label: "Toggle theme", description: "Switch light/dark", run: () => setTheme("system") },
      { id: "toggle-density", kind: "action", label: "Toggle density", description: "Comfortable/compact", run: () => toggleDensity() }
    ];
    const navigation: PaletteItem[] = navItems.map((item) => ({
      id: item.path,
      kind: "nav",
      label: item.label,
      description: item.path,
      run: () => navigate(item.path)
    }));
    return [...actions, ...navigation, ...entities];
  }, [controls, navigate, risks, setTheme, toggleDensity, vendors]);

  const visible = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      const recents = recentEntities
        .map((id) => items.find((item) => item.id === id))
        .filter((item): item is PaletteItem => item != null);
      return [...recents, ...items.slice(0, 12)];
    }
    const scope = trimmed[0];
    const plain = scope === ">" || scope === "#" || scope === "/" ? trimmed.slice(1) : trimmed;
    const scoped = items.filter((item) => {
      if (scope === ">") return item.kind === "action";
      if (scope === "#") return item.kind === "entity";
      if (scope === "/") return item.kind === "nav";
      return true;
    });
    return fuzzyRank(scoped, plain, (item) => `${item.label} ${item.description}`)
      .slice(0, 20)
      .map((entry) => entry.item);
  }, [items, query, recentEntities]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setActive(0);
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (!open) return;
      if ((event.metaKey || event.ctrlKey) && /^[1-9]$/.test(event.key)) {
        const idx = Number(event.key) - 1;
        const item = visible[idx];
        if (item) {
          item.run();
          setLastSelection(item.id);
          addRecentEntity(item.id);
          setOpen(false);
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [addRecentEntity, open, setLastSelection, setOpen, visible]);

  return (
    <Dialog open={open} onClose={() => setOpen(false)} title="Command palette">
      <input
        autoFocus
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") setActive((prev) => Math.min(prev + 1, Math.max(0, visible.length - 1)));
          if (event.key === "ArrowUp") setActive((prev) => Math.max(prev - 1, 0));
          if (event.key === "Enter") {
            const item = visible[active];
            if (item) {
              item.run();
              addRecentEntity(item.id);
              addSearchHistory(query);
              setLastSelection(item.id);
              setOpen(false);
            }
          }
          if (event.key === "Escape") {
            setOpen(false);
          }
        }}
        placeholder="Search or jump to…"
        className="mb-3 h-10 w-full rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface)] px-3 text-sm"
      />
      <div className="mb-2 flex items-center gap-2 text-xs text-[var(--text-tertiary)]">
        <KbdHint keys="> actions" />
        <KbdHint keys="# entities" />
        <KbdHint keys="/ navigation" />
      </div>
      <div className="max-h-[50vh] overflow-auto">
        {visible.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              item.run();
              addRecentEntity(item.id);
              setLastSelection(item.id);
              setOpen(false);
            }}
            className={`block w-full rounded-[6px] px-2 py-2 text-left ${index === active ? "bg-[var(--bg-surface-2)]" : ""}`}
          >
            <div className="text-sm font-medium">{item.label}</div>
            <div className="text-xs text-[var(--text-secondary)]">{item.description}</div>
          </button>
        ))}
      </div>
    </Dialog>
  );
}
