// file: src/components/command/CommandPalette.tsx
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Search, CornerDownLeft } from "lucide-react";
import { Portal, KbdHint } from "@/components/ui";
import { useUiStore } from "@/stores/uiStore";
import { useEntitiesStore } from "@/stores/entitiesStore";
import { useViewsStore } from "@/stores/viewsStore";
import { fuzzyScore } from "@/lib/fuzzy";
import { entityHref } from "@/lib/links";
import { buildEntityIndex, type CommandItem, type CommandKind } from "./buildIndex";
import { cn } from "@/lib/cn";

export function CommandPalette() {
  const open = useUiStore((s) => s.commandPaletteOpen);
  const setOpen = useUiStore((s) => s.setCommandPaletteOpen);
  const cycleTheme = useUiStore((s) => s.cycleTheme);
  const toggleDensity = useUiStore((s) => s.toggleDensity);
  const store = useEntitiesStore();
  const recents = useViewsStore((s) => s.recentEntities);
  const pushRecent = useViewsStore((s) => s.pushRecent);
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  const actions: CommandItem[] = useMemo(() => [
    { id: "a:control", kind: "action", label: "Create control", group: "Quick actions", keywords: "new control create", onRun: () => navigate("/app/controls/new") },
    { id: "a:risk", kind: "action", label: "Create risk", group: "Quick actions", keywords: "new risk create", onRun: () => navigate("/app/risks/new") },
    { id: "a:tasks", kind: "action", label: "Open today's tasks", group: "Quick actions", keywords: "tasks today due", onRun: () => navigate("/app/tasks?due=7") },
    { id: "a:theme", kind: "action", label: "Toggle theme", group: "Quick actions", keywords: "theme dark light", onRun: cycleTheme },
    { id: "a:density", kind: "action", label: "Toggle density", group: "Quick actions", keywords: "density compact comfortable", onRun: toggleDensity },
  ], [navigate, cycleTheme, toggleDensity]);

  const index = useMemo(() => (open ? buildEntityIndex(store) : []), [open, store]);
  const navItems = useMemo(() => index.filter((i) => i.kind === "nav"), [index]);
  const recentItems: CommandItem[] = useMemo(
    () => recents.slice(0, 5).map((e) => ({ id: `r:${e.id}`, kind: "entity", label: e.label, sublabel: e.title, group: "Recent", keywords: "", href: entityHref(e.type, e.id), entity: e })),
    [recents],
  );

  let scope: CommandKind | null = null;
  let q = query;
  if (query.startsWith(">")) { scope = "action"; q = query.slice(1); }
  else if (query.startsWith("#")) { scope = "entity"; q = query.slice(1); }
  else if (query.startsWith("/")) { scope = "nav"; q = query.slice(1); }

  const visible = useMemo(() => {
    if (q.trim() === "" && !scope) return [...recentItems, ...actions, ...navItems];
    const pool = [...index, ...actions].filter((it) => !scope || it.kind === scope);
    return pool
      .map((it) => ({ it, s: Math.max(fuzzyScore(q, it.label) ?? -1, fuzzyScore(q, it.keywords) ?? -1) }))
      .filter((x) => x.s >= 0)
      .sort((a, b) => b.s - a.s)
      .slice(0, 40)
      .map((x) => x.it);
  }, [q, scope, index, actions, navItems, recentItems]);

  useEffect(() => { if (open) { setQuery(""); setActive(0); } }, [open]);
  useEffect(() => { setActive(0); }, [query]);
  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-idx="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const select = (item: CommandItem | undefined) => {
    if (!item) return;
    setOpen(false);
    if (item.entity) pushRecent({ ...item.entity, at: new Date().toISOString() });
    if (item.href) navigate(item.href);
    else item.onRun?.();
  };

  let lastGroup = "";

  return (
    <Portal>
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[70] flex items-start justify-center sm:pt-[12vh]">
            <motion.div className="fixed inset-0 bg-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.12 }} onClick={() => setOpen(false)} aria-hidden />
            <motion.div
              role="dialog" aria-modal="true" aria-label="Command palette"
              initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.15 }}
              className="relative z-10 flex h-full w-full flex-col overflow-hidden border-subtle bg-surface sm:h-auto sm:max-h-[70vh] sm:w-[36rem] sm:rounded-modal sm:border sm:shadow-pop"
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, visible.length - 1)); }
                else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
                else if (e.key === "Enter") { e.preventDefault(); select(visible[active]); }
                else if (e.key === "Escape") { e.preventDefault(); setOpen(false); }
                else if (e.metaKey && /^[1-9]$/.test(e.key)) { e.preventDefault(); select(visible[Number(e.key) - 1]); }
              }}
            >
              <div className="flex items-center gap-2.5 border-b border-subtle px-3.5">
                <Search className="size-4 text-tertiary" aria-hidden />
                <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search or jump to…  (try > for actions, # entities, / nav)"
                  className="h-12 w-full bg-transparent text-[14px] text-primary outline-none placeholder:text-tertiary" aria-label="Command palette search" />
                <KbdHint keys={["Esc"]} />
              </div>
              <div ref={listRef} className="min-h-0 flex-1 overflow-y-auto p-1.5">
                {visible.length === 0 && <p className="px-3 py-8 text-center text-[13px] text-tertiary">No results for “{q}”.</p>}
                {visible.map((item, i) => {
                  const header = item.group !== lastGroup ? item.group : null;
                  lastGroup = item.group;
                  return (
                    <div key={item.id}>
                      {header && <p className="overline px-2 pb-1 pt-2 text-tertiary">{header}</p>}
                      <button type="button" data-idx={i} onMouseMove={() => setActive(i)} onClick={() => select(item)}
                        className={cn("flex w-full items-center gap-2.5 rounded-control px-2 py-2 text-left", i === active ? "bg-surface-2" : "")}>
                        <span className={cn("rounded-chip px-1 font-mono text-[10px]", item.kind === "action" ? "bg-info-soft text-info" : item.kind === "nav" ? "bg-surface-2 text-tertiary" : "bg-surface-2 text-tertiary")}>{item.kind === "entity" ? item.label : item.kind === "nav" ? "go" : "run"}</span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[13px] text-primary">{item.kind === "entity" ? item.sublabel : item.label}</span>
                        </span>
                        {i === active && <CornerDownLeft className="size-3.5 text-tertiary" aria-hidden />}
                        {i < 9 && <span className="hidden sm:block"><KbdHint keys={["⌘", String(i + 1)]} /></span>}
                      </button>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </Portal>
  );
}
