import clsx from "clsx";
import { ChevronDown, PanelLeftClose } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";
import { useEntitiesStore } from "../../stores/entities";
import { useUiStore } from "../../stores/ui";
import { Avatar, Button, Tooltip } from "../ui";
import { navItems } from "./nav";

type Props = { mobileOpen: boolean; onMobileClose: () => void };

export function Sidebar({ mobileOpen, onMobileClose }: Props) {
  const collapsed = useUiStore((state) => state.sidebarCollapsed);
  const toggle = useUiStore((state) => state.toggleSidebar);
  const tasks = useEntitiesStore(useShallow((state) => Object.values(state.tasks).filter((task) => task.assigneeId === "PER-001")));
  const current = useEntitiesStore((state) => state.people["PER-001"]);
  return (
    <aside className={clsx("app-sidebar fixed inset-y-0 left-0 z-30 flex flex-col border-r border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-[width,transform] duration-200 md:translate-x-0", collapsed ? "md:w-14" : "md:w-60", mobileOpen ? "translate-x-0" : "-translate-x-full", "w-60")}>
      <div className="flex h-14 items-center gap-2 border-b border-[var(--border-subtle)] px-3">
        <span className="grid h-6 w-6 place-items-center rounded bg-[var(--accent)] text-xs font-bold text-[var(--accent-fg)]">H</span>
        {!collapsed ? <><span className="font-semibold">Helix Demo, Inc.</span><ChevronDown size={14} /></> : null}
      </div>
      <nav className="flex-1 overflow-auto p-2">
        <NavSection title="WORKSPACE" collapsed={collapsed} />
        {navItems.filter((item) => item.section === "workspace").map((item) => <NavEntry key={item.path} item={item} collapsed={collapsed} badge={item.label === "Tasks" ? tasks.filter((task) => task.state !== "done").length : 0} onClick={onMobileClose} />)}
        <NavSection title="ADMIN" collapsed={collapsed} />
        {navItems.filter((item) => item.section === "admin").map((item) => <NavEntry key={item.path} item={item} collapsed={collapsed} onClick={onMobileClose} />)}
      </nav>
      {!collapsed ? <div className="m-2 rounded-lg border border-[var(--border-subtle)] p-3 text-xs text-[var(--text-secondary)]">Scale plan · 11,420 / 15,000 evidence items</div> : null}
      <div className="flex items-center gap-2 border-t border-[var(--border-subtle)] p-2">
        {current ? <Avatar name={current.name} /> : null}
        {!collapsed && current ? <div className="min-w-0 flex-1"><div className="truncate text-sm font-medium">{current.name}</div><div className="truncate text-xs text-[var(--text-secondary)]">{current.role}</div></div> : null}
        <Button size="sm" variant="ghost" onClick={toggle} aria-label="Toggle sidebar"><PanelLeftClose size={15} /></Button>
      </div>
    </aside>
  );
}

function NavSection({ title, collapsed }: { title: string; collapsed: boolean }) {
  return collapsed ? null : <div className="px-2 pb-1 pt-3 label">{title}</div>;
}

function NavEntry({ item, collapsed, badge = 0, onClick }: { item: (typeof navItems)[number]; collapsed: boolean; badge?: number; onClick: () => void }) {
  const Icon = item.icon;
  const link = (
    <NavLink to={item.path} end={item.path === "/app"} onClick={onClick} className={({ isActive }) => clsx("mb-1 flex h-9 items-center gap-2 rounded-md px-2 text-sm", isActive ? "bg-[var(--bg-surface-2)] text-[var(--text-primary)]" : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)]")}>
      <Icon size={17} />
      {!collapsed ? <span className="flex-1">{item.label}</span> : null}
      {!collapsed && badge ? <span className="rounded bg-[var(--bg-surface-2)] px-1.5 text-xs">{badge}</span> : null}
    </NavLink>
  );
  return collapsed ? <Tooltip label={item.label}>{link}</Tooltip> : link;
}
