import { NavLink, useLocation } from "react-router-dom";
import { BarChart3, BookOpen, Boxes, ClipboardList, FileText, Globe2, LayoutDashboard, ListTodo, MonitorCog, ReceiptText, ShieldAlert, Sparkles, Users, Wand2 } from "lucide-react";
import { useShallow } from "zustand/react/shallow";
import { cn } from "@/lib/utils";
import { useEntitiesStore, selectCurrentUser, selectMyTasks } from "@/stores/useEntitiesStore";
import { useUiStore } from "@/stores/useUiStore";
import { Avatar, Button, Tooltip } from "@/components/ui";
import { KbdHint } from "@/components/ui";
import { useNavigate } from "react-router-dom";

const navItems = [
  { to: "/app", label: "Overview", icon: LayoutDashboard },
  { to: "/app/tasks", label: "Tasks", icon: ListTodo },
  { to: "/app/frameworks", label: "Frameworks", icon: ShieldAlert },
  { to: "/app/controls", label: "Controls", icon: Boxes },
  { to: "/app/evidence", label: "Evidence", icon: ClipboardList },
  { to: "/app/risks", label: "Risks", icon: BarChart3 },
  { to: "/app/vendors", label: "Vendors", icon: Globe2 },
  { to: "/app/audits", label: "Audits", icon: BookOpen },
  { to: "/app/incidents", label: "Incidents", icon: FileText },
  { to: "/app/policies", label: "Policies", icon: ReceiptText },
  { to: "/app/trainings", label: "Trainings", icon: Sparkles },
  { to: "/app/people", label: "People", icon: Users },
  { to: "/app/reports", label: "Reports", icon: MonitorCog },
] as const;

export function Sidebar(): JSX.Element {
  const collapsed = useUiStore((state) => state.sidebarCollapsed);
  const mobileOpen = useUiStore((state) => state.sidebarMobileOpen);
  const setMobileOpen = useUiStore((state) => state.setSidebarMobileOpen);
  const toggleSidebar = useUiStore((state) => state.toggleSidebar);
  const currentUser = useEntitiesStore(selectCurrentUser);
  const myTasks = useEntitiesStore(useShallow((state) => selectMyTasks(currentUser?.id ?? "")(state)));
  const navigate = useNavigate();
  const location = useLocation();
  const width = collapsed ? "w-14" : "w-60";

  const content = (
    <aside className={cn("sidebar fixed left-0 top-0 z-30 flex h-screen flex-col border-r border-[var(--border-subtle)] bg-[var(--bg-app)] transition-[width,transform] duration-200", width, mobileOpen ? "translate-x-0" : "-translate-x-full sm:translate-x-0")}>
      <div className="flex h-14 items-center gap-3 border-b border-[var(--border-subtle)] px-4">
        <div className="flex h-6 w-6 items-center justify-center rounded-[var(--radius-control)] bg-[var(--accent)] text-[11px] font-semibold text-[var(--accent-fg)]">H</div>
        {!collapsed ? (
          <div className="min-w-0">
            <div className="text-sm font-semibold">Helix Demo, Inc.</div>
            <div className="text-xs text-[var(--text-secondary)]">Workspace</div>
          </div>
        ) : null}
      </div>
      <div className="flex-1 overflow-y-auto p-2">
        <div className="px-2 py-2 text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--text-tertiary)]">{collapsed ? "W" : "Workspace"}</div>
        <nav className="space-y-1">
          {navItems.map((item) => {
            const active = location.pathname === item.to || location.pathname.startsWith(`${item.to}/`);
            const Icon = item.icon;
            const link = <NavLink key={item.to} to={item.to} className={cn("flex items-center gap-3 rounded-[var(--radius-control)] px-3 py-2 text-sm transition-colors hover:bg-[var(--bg-surface-2)]", active ? "bg-[var(--bg-surface-2)] text-[var(--text-primary)]" : "text-[var(--text-secondary)]")}>{<Icon className="h-4 w-4 shrink-0" />}{!collapsed ? <span className="truncate">{item.label}</span> : null}{item.label === "Tasks" && myTasks.length > 0 ? <span className="ml-auto rounded-full bg-[var(--bg-surface-2)] px-2 py-0.5 text-[10px]">{myTasks.length}</span> : null}</NavLink>;
            return collapsed ? <Tooltip key={item.to} label={item.label}>{link}</Tooltip> : link;
          })}
        </nav>
      </div>
      <div className="border-t border-[var(--border-subtle)] p-3">
        {!collapsed ? <div className="mb-3 rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-xs text-[var(--text-secondary)]">Scale plan · 11,420 / 15,000 evidence items</div> : null}
        {currentUser ? <button className={cn("flex w-full items-center gap-3 rounded-[var(--radius-control)] px-2 py-2 text-left hover:bg-[var(--bg-surface-2)]", collapsed ? "justify-center" : "")} onClick={() => navigate("/app/settings")}><Avatar name={currentUser.name} className="h-8 w-8" />{!collapsed ? <div className="min-w-0"><div className="text-sm">{currentUser.name}</div><div className="text-xs text-[var(--text-secondary)]">{currentUser.role}</div></div> : null}</button> : null}
        <div className="mt-3 flex items-center justify-between">
          <Button tone="ghost" size="sm" onClick={toggleSidebar}>{collapsed ? <Wand2 className="h-4 w-4" /> : <span>Collapse</span>}</Button>
          {!collapsed ? <KbdHint>[</KbdHint> : null}
        </div>
      </div>
    </aside>
  );

  return <>{content}{mobileOpen ? <div className="fixed inset-0 z-20 bg-[var(--bg-overlay)] sm:hidden" onClick={() => setMobileOpen(false)} /> : null}</>;
}
