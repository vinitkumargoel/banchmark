// file: src/components/layout/Sidebar.tsx
import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import clsx from "clsx";
import {
  LayoutDashboard, CheckSquare, Shield, SlidersHorizontal, FileText,
  AlertTriangle, Building2, ClipboardCheck, Siren, ScrollText,
  GraduationCap, Users, BarChart3, Settings, HelpCircle,
  ChevronLeft, ChevronRight, Menu, X,
} from "lucide-react";
import { useUiStore } from "../../stores/useUiStore";
import { useEntitiesStore } from "../../stores/useEntitiesStore";
import { Avatar } from "../ui/Avatar";
import { Tooltip } from "../ui/Tooltip";

const navGroups = [
  {
    label: "WORKSPACE",
    items: [
      { to: "/app", icon: LayoutDashboard, label: "Overview" },
      { to: "/app/tasks", icon: CheckSquare, label: "Tasks", badge: true },
      { to: "/app/frameworks", icon: Shield, label: "Frameworks" },
      { to: "/app/controls", icon: SlidersHorizontal, label: "Controls" },
      { to: "/app/evidence", icon: FileText, label: "Evidence" },
      { to: "/app/risks", icon: AlertTriangle, label: "Risks" },
      { to: "/app/vendors", icon: Building2, label: "Vendors" },
      { to: "/app/audits", icon: ClipboardCheck, label: "Audits" },
      { to: "/app/incidents", icon: Siren, label: "Incidents" },
      { to: "/app/policies", icon: ScrollText, label: "Policies" },
      { to: "/app/trainings", icon: GraduationCap, label: "Trainings" },
      { to: "/app/people", icon: Users, label: "People" },
      { to: "/app/reports", icon: BarChart3, label: "Reports" },
    ],
  },
  {
    label: "ADMIN",
    items: [
      { to: "/app/settings", icon: Settings, label: "Settings" },
      { to: "/app/help", icon: HelpCircle, label: "Help" },
    ],
  },
];

export function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const sidebarCollapsed = useUiStore((s) => s.sidebarCollapsed);
  const toggleSidebar = useUiStore((s) => s.toggleSidebar);
  const location = useLocation();
  const tasks = useEntitiesStore((s) => s.tasks);
  const myTaskCount = tasks.filter(
    (t) => t.assigneeId === "P-00001" && t.status !== "done"
  ).length;
  const currentUser = useEntitiesStore((s) =>
    s.people.find((p) => p.isCurrentUser)
  );

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const sidebarContent = (
    <div className="flex h-full flex-col bg-bg-surface border-r border-border-subtle">
      <div className={clsx("flex items-center gap-2 border-b border-border-subtle", sidebarCollapsed && !mobileOpen ? "justify-center p-2" : "p-3")}>
        <div className="flex h-6 w-6 items-center justify-center rounded bg-accent text-accent-fg text-[10px] font-bold flex-shrink-0">H</div>
        {(!sidebarCollapsed || mobileOpen) && (
          <div className="flex-1 min-w-0">
            <div className="text-[13px] font-medium text-text-primary truncate">Helix Demo, Inc.</div>
          </div>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto py-2">
        {navGroups.map((group) => (
          <div key={group.label} className="mb-2">
            {(!sidebarCollapsed || mobileOpen) && (
              <div className="px-3 py-1 text-[11px] font-medium uppercase tracking-[0.06em] text-text-tertiary">
                {group.label}
              </div>
            )}
            {group.items.map((item) => {
              const Icon = item.icon;
              const link = (
                <NavLink
                  to={item.to}
                  key={item.to}
                  className={({ isActive }) =>
                    clsx(
                      "flex items-center gap-2 mx-1.5 my-0.5 rounded-[var(--radius-input)] transition-colors",
                      sidebarCollapsed && !mobileOpen ? "justify-center p-1.5" : "px-2 py-1.5",
                      isActive
                        ? "bg-bg-surface-2 text-text-primary font-medium"
                        : "text-text-secondary hover:text-text-primary hover:bg-bg-surface-2"
                    )
                  }
                >
                  <Icon className="h-4 w-4 flex-shrink-0" />
                  {(!sidebarCollapsed || mobileOpen) && (
                    <>
                      <span className="text-[13px] flex-1 truncate">{item.label}</span>
                      {item.badge && myTaskCount > 0 && (
                        <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-accent px-1 text-[10px] font-medium text-accent-fg tabular-nums">
                          {myTaskCount}
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              );
              if (sidebarCollapsed && !mobileOpen && item.badge) return link;
              if (sidebarCollapsed && !mobileOpen) {
                return (
                  <Tooltip key={item.to} content={item.label}>
                    {link}
                  </Tooltip>
                );
              }
              return link;
            })}
          </div>
        ))}
      </nav>

      <div className="border-t border-border-subtle p-2 flex-shrink-0">
        {(!sidebarCollapsed || mobileOpen) && (
          <div className="mb-2 rounded-[var(--radius-card)] bg-bg-surface-2 p-2">
            <div className="text-[11px] text-text-tertiary">Scale plan</div>
            <div className="text-[12px] text-text-secondary font-medium tabular-nums">11,420 / 15,000 evidence items</div>
            <div className="mt-1 h-1 rounded-full bg-border-subtle">
              <div className="h-full w-[76%] rounded-full bg-accent" />
            </div>
          </div>
        )}
        <button
          className={clsx(
            "flex w-full items-center gap-2 rounded-[var(--radius-input)] p-1.5 hover:bg-bg-surface-2 transition-colors",
            sidebarCollapsed && !mobileOpen && "justify-center"
          )}
        >
          <Avatar name={currentUser?.name ?? "SC"} size="sm" />
          {(!sidebarCollapsed || mobileOpen) && (
            <div className="flex-1 text-left min-w-0">
              <div className="text-[12px] font-medium text-text-primary truncate">{currentUser?.name ?? "Sarah Chen"}</div>
              <div className="text-[11px] text-text-tertiary truncate">{currentUser?.role ?? "Head of Security"}</div>
            </div>
          )}
        </button>
      </div>

      {!mobileOpen && (
        <button
          onClick={toggleSidebar}
          className="hidden md:flex absolute -right-3 top-16 h-6 w-6 items-center justify-center rounded-full border border-border bg-bg-surface text-text-tertiary hover:text-text-secondary shadow-overlay"
          aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {sidebarCollapsed ? <ChevronRight className="h-3 w-3" /> : <ChevronLeft className="h-3 w-3" />}
        </button>
      )}
    </div>
  );

  return (
    <>
      <button
        className="md:hidden fixed top-3 left-3 z-50 p-1.5 rounded-[var(--radius-input)] bg-bg-surface border border-border text-text-secondary shadow-overlay"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle menu"
      >
        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      <aside
        className={clsx(
          "hidden md:block relative flex-shrink-0 transition-[width] duration-180",
          sidebarCollapsed ? "w-[56px]" : "w-[240px]"
        )}
      >
        <div className="h-screen sticky top-0">
          {sidebarContent}
        </div>
      </aside>

      {mobileOpen && (
        <>
          <div
            className="md:hidden fixed inset-0 z-40 bg-[var(--bg-overlay)]"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="md:hidden fixed left-0 top-0 bottom-0 z-50 w-[280px] max-w-[85vw] overflow-y-auto" style={{ animation: "drawerSlideIn 200ms ease" }}>
            {sidebarContent}
          </aside>
        </>
      )}
    </>
  );
}
