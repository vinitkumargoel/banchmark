import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import { useShallow } from "zustand/react/shallow";
import { useEntitiesStore } from "@/stores/useEntitiesStore";
import { useUiStore } from "@/stores/useUiStore";
import { Dialog, KbdHint, Badge } from "@/components/ui";
import { fuzzyRank, type FuzzyCandidate } from "@/hooks/useFuzzyMatch";
import { useKeyboardShortcut } from "@/hooks/useKeyboardShortcut";
import { cn } from "@/lib/utils";

type ActionId = "create-control" | "create-risk" | "create-vendor" | "today-tasks" | "toggle-theme" | "toggle-density";

interface PaletteItem {
  id: string;
  label: string;
  description?: string;
  kind: "entity" | "route" | "action";
  href?: string;
  actionId?: ActionId;
}

const routes: PaletteItem[] = [
  { id: "/app", label: "Overview", kind: "route", href: "/app" },
  { id: "/app/controls", label: "Controls", kind: "route", href: "/app/controls" },
  { id: "/app/risks", label: "Risks", kind: "route", href: "/app/risks" },
  { id: "/app/vendors", label: "Vendors", kind: "route", href: "/app/vendors" },
  { id: "/app/audits", label: "Audits", kind: "route", href: "/app/audits" },
  { id: "/app/incidents", label: "Incidents", kind: "route", href: "/app/incidents" },
  { id: "/app/policies", label: "Policies", kind: "route", href: "/app/policies" },
  { id: "/app/trainings", label: "Trainings", kind: "route", href: "/app/trainings" },
  { id: "/app/tasks", label: "Tasks", kind: "route", href: "/app/tasks" },
  { id: "/app/people", label: "People", kind: "route", href: "/app/people" },
  { id: "/app/reports", label: "Reports", kind: "route", href: "/app/reports" },
  { id: "/app/settings", label: "Settings", kind: "route", href: "/app/settings" },
];

export function CommandPalette(): JSX.Element {
  const open = useUiStore((state) => state.commandPaletteOpen);
  const setOpen = useUiStore((state) => state.setCommandPaletteOpen);
  const theme = useUiStore((state) => state.theme);
  const setTheme = useUiStore((state) => state.setTheme);
  const toggleDensity = useUiStore((state) => state.toggleDensity);
  const pushRecentEntity = useUiStore((state) => state.pushRecentEntity);
  const pushSearchHistory = useUiStore((state) => state.pushSearchHistory);
  const recentEntities = useUiStore((state) => state.recentEntities);
  const controls = useEntitiesStore(useShallow((state) => Object.values(state.controls)));
  const risks = useEntitiesStore(useShallow((state) => Object.values(state.risks)));
  const vendors = useEntitiesStore(useShallow((state) => Object.values(state.vendors)));
  const audits = useEntitiesStore(useShallow((state) => Object.values(state.audits)));
  const incidents = useEntitiesStore(useShallow((state) => Object.values(state.incidents)));
  const policies = useEntitiesStore(useShallow((state) => Object.values(state.policies)));
  const people = useEntitiesStore(useShallow((state) => Object.values(state.people)));
  const evidence = useEntitiesStore(useShallow((state) => Object.values(state.evidence)));
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const items = useMemo(() => {
    const entityItems: PaletteItem[] = [
      ...controls.map((control) => ({ id: control.id, label: control.id, description: control.name, kind: "entity" as const, href: `/app/controls?drawer=control:${control.id}` })),
      ...risks.map((risk) => ({ id: risk.id, label: risk.id, description: risk.title, kind: "entity" as const, href: `/app/risks?drawer=risk:${risk.id}` })),
      ...vendors.map((vendor) => ({ id: vendor.id, label: vendor.name, description: vendor.category, kind: "entity" as const, href: `/app/vendors/${vendor.id}` })),
      ...audits.map((audit) => ({ id: audit.id, label: audit.name, description: audit.state, kind: "entity" as const, href: `/app/audits/${audit.id}` })),
      ...incidents.map((incident) => ({ id: incident.id, label: incident.title, description: incident.state, kind: "entity" as const, href: `/app/incidents/${incident.id}` })),
      ...policies.map((policy) => ({ id: policy.id, label: policy.title, description: policy.category, kind: "entity" as const, href: `/app/policies?policy=${policy.id}` })),
      ...people.map((person) => ({ id: person.id, label: person.name, description: person.role, kind: "entity" as const, href: `/app/people?person=${person.id}` })),
      ...evidence.map((item) => ({ id: item.id, label: item.name, description: item.type, kind: "entity" as const, href: `/app/evidence?drawer=evidence:${item.id}` })),
      { id: "create-control", label: "Create control", kind: "action", actionId: "create-control" },
      { id: "create-risk", label: "Create risk", kind: "action", actionId: "create-risk" },
      { id: "create-vendor", label: "Create vendor", kind: "action", actionId: "create-vendor" },
      { id: "today-tasks", label: "Open today's tasks", kind: "action", actionId: "today-tasks" },
      { id: "toggle-theme", label: "Toggle theme", kind: "action", actionId: "toggle-theme" },
      { id: "toggle-density", label: "Toggle density", kind: "action", actionId: "toggle-density" },
      ...routes,
    ];
    if (!query.trim()) return entityItems;
    const scope = query.startsWith(">") ? "action" : query.startsWith("#") ? "entity" : query.startsWith("/") ? "route" : "all";
    const normalized = query.replace(/^[>#/]\s*/, "");
    const candidates: FuzzyCandidate<PaletteItem>[] = entityItems
      .filter((item) => scope === "all" || item.kind === scope)
      .map((item) => ({ id: item.id, label: `${item.label} ${item.description ?? ""}`, value: item, scope: item.kind }));
    return fuzzyRank(normalized, candidates).map((candidate) => candidate.value);
  }, [audits, controls, evidence, incidents, people, policies, query, risks, vendors]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActiveIndex(0);
    inputRef.current?.focus();
  }, [open]);

  useKeyboardShortcut((event) => {
    if (!open) return;
    if ((event.metaKey || event.ctrlKey) && /^\d$/.test(event.key)) {
      const index = Number(event.key) - 1;
      if (items[index]) {
        event.preventDefault();
        void handleSelect(items[index]);
      }
    }
  });

  async function handleSelect(item: PaletteItem): Promise<void> {
    if (item.kind === "action" && item.actionId) {
      if (item.actionId === "create-control") navigate("/app/controls/new");
      if (item.actionId === "create-risk") navigate("/app/risks/new");
      if (item.actionId === "create-vendor") navigate("/app/vendors/new");
      if (item.actionId === "today-tasks") navigate("/app/tasks?assignee=me");
      if (item.actionId === "toggle-theme") setTheme(theme === "dark" ? "system" : theme === "light" ? "dark" : "light");
      if (item.actionId === "toggle-density") toggleDensity();
      pushSearchHistory(query);
    } else if (item.href) {
      navigate(item.href);
      pushRecentEntity({ id: item.id, entityType: item.kind, label: item.label, href: item.href });
    }
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen} title="Search or jump to…" className="sm:max-w-3xl">
      <div className="space-y-3 p-4">
        <div className="flex items-center gap-2 rounded-[var(--radius-control)] border border-[var(--border)] bg-[var(--bg-surface-2)] px-3">
          <Search className="h-4 w-4 text-[var(--text-tertiary)]" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowDown") {
                event.preventDefault();
                setActiveIndex((index) => Math.min(items.length - 1, index + 1));
              }
              if (event.key === "ArrowUp") {
                event.preventDefault();
                setActiveIndex((index) => Math.max(0, index - 1));
              }
              if (event.key === "Enter" && items[activeIndex]) {
                event.preventDefault();
                void handleSelect(items[activeIndex]);
              }
              if (event.key === "Escape") setOpen(false);
            }}
            className="h-10 flex-1 border-0 bg-transparent text-sm outline-none"
            placeholder="Search or jump to…"
          />
          <KbdHint>Esc</KbdHint>
        </div>
        <div className="max-h-[60vh] overflow-auto rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <div className="grid gap-1 p-2">
            {!query.trim() ? (
              <>
                {recentEntities.length > 0 ? (
                  <Section title="Recent">
                    {recentEntities.map((item) => (
                      <ResultRow
                        key={item.id}
                        item={{ id: item.id, label: item.label, description: item.entityType, kind: "entity", href: item.href }}
                        active={false}
                        onClick={() => void handleSelect({ id: item.id, label: item.label, kind: "entity", href: item.href })}
                      />
                    ))}
                  </Section>
                ) : null}
                <Section title="Quick actions">
                  {[
                    { id: "create-control", label: "Create control", kind: "action" as const, actionId: "create-control" as const },
                    { id: "create-risk", label: "Create risk", kind: "action" as const, actionId: "create-risk" as const },
                    { id: "today-tasks", label: "Open today's tasks", kind: "action" as const, actionId: "today-tasks" as const },
                    { id: "toggle-theme", label: "Toggle theme", kind: "action" as const, actionId: "toggle-theme" as const },
                    { id: "toggle-density", label: "Toggle density", kind: "action" as const, actionId: "toggle-density" as const },
                  ].map((item) => (
                    <ResultRow key={item.id} item={item} active={false} onClick={() => void handleSelect(item)} />
                  ))}
                </Section>
                <Section title="Navigation">
                  {routes.map((item) => (
                    <ResultRow key={item.id} item={item} active={false} onClick={() => void handleSelect(item)} />
                  ))}
                </Section>
              </>
            ) : items.length > 0 ? (
              items.map((item, index) => <ResultRow key={item.id} item={item} active={index === activeIndex} onClick={() => void handleSelect(item)} />)
            ) : (
              <div className="p-6 text-sm text-[var(--text-secondary)]">No results</div>
            )}
          </div>
        </div>
      </div>
    </Dialog>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }): JSX.Element {
  return <div className="space-y-1"><div className="px-2 pt-1 text-[11px] uppercase tracking-[0.06em] text-[var(--text-tertiary)]">{title}</div><div className="space-y-1">{children}</div></div>;
}

function ResultRow({ item, active, onClick }: { item: PaletteItem; active: boolean; onClick: () => void }): JSX.Element {
  return <button className={cn("flex w-full items-center justify-between rounded-[var(--radius-control)] px-3 py-2 text-left text-sm", active ? "bg-[var(--bg-surface-2)]" : "hover:bg-[var(--bg-surface-2)]")} onMouseEnter={() => undefined} onClick={onClick}><div><div className="font-medium">{item.label}</div>{item.description ? <div className="text-xs text-[var(--text-secondary)]">{item.description}</div> : null}</div><Badge tone="neutral">{item.kind}</Badge></button>;
}
