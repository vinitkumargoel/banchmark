import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fuzzyFilter } from "@/hooks/use-fuzzy-match";
import { useFocusTrap } from "@/hooks/use-focus-trap";
import { useEntitiesStore } from "@/stores/entities-store";
import { useUiStore } from "@/stores/ui-store";
import { Dialog } from "@/components/ui/Dialog";
import { KbdHint } from "@/components/ui/KbdHint";

type Result = { id: string; label: string; href?: string; action?: () => void; meta: string };

export function CommandPalette() {
  const open = useUiStore((state) => state.commandPaletteOpen);
  const setOpen = useUiStore((state) => state.setPaletteOpen);
  const recent = useUiStore((state) => state.recentEntities);
  const remember = useUiStore((state) => state.rememberEntity);
  const entities = useEntitiesStore();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  useFocusTrap(open, () => setOpen(false));

  const results = useMemo<Result[]>(() => {
    const quick: Result[] = [
      { id: "create-control", label: "Create control", href: "/app/controls/new", meta: "Action" },
      { id: "create-risk", label: "Create risk", href: "/app/risks/new", meta: "Action" },
      { id: "tasks", label: "Open today's tasks", href: "/app/tasks", meta: "Action" },
    ];
    const nav: Result[] = [
      { id: "nav-overview", label: "Overview", href: "/app", meta: "Navigation" },
      { id: "nav-controls", label: "Controls", href: "/app/controls", meta: "Navigation" },
      { id: "nav-risks", label: "Risks", href: "/app/risks", meta: "Navigation" },
      { id: "nav-vendors", label: "Vendors", href: "/app/vendors", meta: "Navigation" },
    ];
    const records: Result[] = [
      ...Object.values(entities.controls).slice(0, 20).map((item) => ({
        id: item.id,
        label: `${item.id} ${item.title}`,
        href: `/app/controls?drawer=control:${item.id}`,
        meta: "Control",
      })),
      ...Object.values(entities.risks).slice(0, 10).map((item) => ({
        id: item.id,
        label: `${item.id} ${item.title}`,
        href: `/app/risks?drawer=risk:${item.id}`,
        meta: "Risk",
      })),
      ...Object.values(entities.vendors).slice(0, 10).map((item) => ({
        id: item.id,
        label: item.name,
        href: `/app/vendors/${item.id}`,
        meta: "Vendor",
      })),
    ];
    if (!query.trim()) {
      return [
        ...recent.map((item) => ({ id: item.id, label: item.label, href: item.href, meta: "Recent" })),
        ...quick,
        ...nav,
      ];
    }
    const scoped = query.startsWith(">")
      ? quick
      : query.startsWith("/")
        ? nav
        : query.startsWith("#")
          ? records
          : [...quick, ...nav, ...records];
    return fuzzyFilter(scoped, query.replace(/^[>#/]/, ""), (item) => item.label);
  }, [entities, query, recent]);

  return (
    <Dialog open={open} onClose={() => setOpen(false)} title="Search or jump to…">
      <div className="mb-3 flex items-center gap-2 rounded-[var(--radius-control)] border border-[var(--border)] px-3">
        <Search className="size-4 text-[var(--text-tertiary)]" />
        <input
          autoFocus
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search or jump to…"
          className="h-10 flex-1 bg-transparent outline-none"
        />
      </div>
      <div className="mb-3 flex gap-2 text-xs text-[var(--text-tertiary)]">
        <KbdHint>&gt;</KbdHint>
        <span>Actions</span>
        <KbdHint>#</KbdHint>
        <span>Entities</span>
        <KbdHint>/</KbdHint>
        <span>Navigation</span>
      </div>
      <div className="grid max-h-96 gap-1 overflow-auto">
        {results.map((result) => (
          <button
            key={result.id}
            type="button"
            className="focus-ring flex items-center justify-between rounded-[var(--radius-control)] px-3 py-2 text-left hover:bg-[var(--bg-surface-2)]"
            onClick={() => {
              if (result.href) {
                navigate(result.href);
                remember({
                  id: result.id,
                  kind: "control",
                  label: result.label,
                  href: result.href,
                  visitedAt: new Date().toISOString(),
                });
              }
              result.action?.();
              setOpen(false);
            }}
          >
            <span>{result.label}</span>
            <span className="text-xs text-[var(--text-tertiary)]">{result.meta}</span>
          </button>
        ))}
      </div>
    </Dialog>
  );
}
