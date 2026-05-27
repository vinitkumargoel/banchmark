import { useMemo } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard, ListChecks, Shield, FileText, AlertTriangle,
  Building2, ClipboardCheck, AlertOctagon, FileSignature, GraduationCap,
  Users, BarChart3, Settings, HelpCircle, ChevronRight,
  PanelLeftClose, PanelLeft,
} from "lucide-react";
import clsx from "clsx";
import { useUiStore } from "../../stores/ui-store";
import { useTasks, useCurrentPerson } from "../../stores/entities-store";
import { Tooltip } from "../ui/Tooltip";
import { Avatar } from "../ui/Avatar";
import { Menu } from "../ui/Menu";

interface NavItem {
  to: string;
  label: string;
  icon: React.ReactNode;
  badge?: number;
}

const workspaceItems: NavItem[] = [
  { to: "/app", label: "Overview", icon: <LayoutDashboard className="w-4 h-4" /> },
  { to: "/app/tasks", label: "Tasks", icon: <ListChecks className="w-4 h-4" /> },
  { to: "/app/frameworks", label: "Frameworks", icon: <Shield className="w-4 h-4" /> },
  { to: "/app/controls", label: "Controls", icon: <FileText className="w-4 h-4" /> },
  { to: "/app/evidence", label: "Evidence", icon: <ClipboardCheck className="w-4 h-4" /> },
  { to: "/app/risks", label: "Risks", icon: <AlertTriangle className="w-4 h-4" /> },
  { to: "/app/vendors", label: "Vendors", icon: <Building2 className="w-4 h-4" /> },
  { to: "/app/audits", label: "Audits", icon: <ClipboardCheck className="w-4 h-4" /> },
  { to: "/app/incidents", label: "Incidents", icon: <AlertOctagon className="w-4 h-4" /> },
  { to: "/app/policies", label: "Policies", icon: <FileSignature className="w-4 h-4" /> },
  { to: "/app/trainings", label: "Trainings", icon: <GraduationCap className="w-4 h-4" /> },
  { to: "/app/people", label: "People", icon: <Users className="w-4 h-4" /> },
  { to: "/app/reports", label: "Reports", icon: <BarChart3 className="w-4 h-4" /> },
];

const adminItems: NavItem[] = [
  { to: "/app/settings", label: "Settings", icon: <Settings className="w-4 h-4" /> },
  { to: "/app/help", label: "Help", icon: <HelpCircle className="w-4 h-4" /> },
];

export function Sidebar() {
  const sidebarCollapsed = useUiStore((s) => s.sidebarCollapsed);
  const toggleSidebar = useUiStore((s) => s.toggleSidebar);
  const location = useLocation();
  const tasksRecord = useTasks();
  const currentPerson = useCurrentPerson();

  const myTaskCount = useMemo(() => {
    if (!currentPerson) return 0;
    return Object.values(tasksRecord).filter(
      (t) => t.assigneeId === currentPerson.id && t.state !== "done"
    ).length;
  }, [tasksRecord, currentPerson]);

  const items = workspaceItems.map((item) =>
    item.label === "Tasks" ? { ...item, badge: myTaskCount } : item
  );

  const workspaceHash = "Helix Demo, Inc.";

  function NavItemLink({ item }: { item: NavItem }) {
    const isActive =
      item.to === "/app"
        ? location.pathname === "/app"
        : location.pathname.startsWith(item.to);

    const link = (
      <NavLink
        to={item.to}
        className={clsx(
          "flex items-center gap-3 px-3 py-2 text-sm rounded-md transition-colors",
          "focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--focus-ring)]",
          isActive
            ? "bg-[var(--bg-surface-2)] text-[var(--text-primary)] font-medium"
            : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-2)]"
        )}
      >
        <span className="shrink-0">{item.icon}</span>
        {!sidebarCollapsed && (
          <>
            <span className="flex-1 truncate">{item.label}</span>
            {item.badge !== undefined && item.badge > 0 && (
              <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] font-medium rounded-full bg-[var(--accent)] text-[var(--accent-fg)]">
                {item.badge}
              </span>
            )}
          </>
        )}
      </NavLink>
    );

    if (sidebarCollapsed) {
      return <Tooltip content={item.label} side="right">{link}</Tooltip>;
    }
    return link;
  }

  return (
    <aside
      data-sidebar
      className={clsx(
        "flex flex-col h-screen border-r border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-all duration-150",
        sidebarCollapsed ? "w-[56px]" : "w-[240px]"
      )}
    >
      {/* Workspace switcher */}
      <div className="flex items-center gap-2 p-3 border-b border-[var(--border-subtle)]">
        <div
          className="w-6 h-6 rounded flex items-center justify-center text-[10px] font-bold text-white shrink-0"
          style={{ backgroundColor: "#4f46e5" }}
        >
          H
        </div>
        {!sidebarCollapsed && (
          <>
            <span className="flex-1 text-sm font-medium text-[var(--text-primary)] truncate">
              {workspaceHash}
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-[var(--text-tertiary)]" />
          </>
        )}
      </div>

      {/* Workspace nav */}
      <div className="flex-1 overflow-y-auto py-2 px-2">
        {!sidebarCollapsed && (
          <p className="px-3 py-1 text-[11px] font-medium text-[var(--text-tertiary)] uppercase tracking-[0.06em]">
            Workspace
          </p>
        )}
        <nav className="flex flex-col gap-0.5">
          {items.map((item) => (
            <NavItemLink key={item.to} item={item} />
          ))}
        </nav>

        {!sidebarCollapsed && (
          <p className="px-3 py-1 mt-4 text-[11px] font-medium text-[var(--text-tertiary)] uppercase tracking-[0.06em]">
            Admin
          </p>
        )}
        <nav className="flex flex-col gap-0.5">
          {adminItems.map((item) => (
            <NavItemLink key={item.to} item={item} />
          ))}
        </nav>
      </div>

      {/* Bottom section */}
      <div className="border-t border-[var(--border-subtle)] p-2">
        {!sidebarCollapsed && (
          <div className="px-3 py-2 mb-2 rounded-md bg-[var(--bg-surface-2)]">
            <p className="text-xs font-medium text-[var(--text-primary)]">Scale plan</p>
            <p className="text-[11px] text-[var(--text-tertiary)]">11,420 / 15,000 evidence items</p>
          </div>
        )}
        {currentPerson && (
          <Menu
            trigger={
              <button className="flex items-center gap-2 w-full px-2 py-1.5 rounded-md hover:bg-[var(--bg-surface-2)] transition-colors">
                <Avatar name={currentPerson.name} size="sm" />
                {!sidebarCollapsed && (
                  <>
                    <div className="flex-1 text-left min-w-0">
                      <p className="text-sm font-medium text-[var(--text-primary)] truncate">
                        {currentPerson.name}
                      </p>
                      <p className="text-[11px] text-[var(--text-tertiary)] truncate">
                        {currentPerson.role}
                      </p>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 text-[var(--text-tertiary)]" />
                  </>
                )}
              </button>
            }
            items={[
              { id: "profile", label: "Profile" },
              { id: "switch-workspace", label: "Switch workspace" },
              { id: "separator-1", label: "", separator: true },
              { id: "sign-out", label: "Sign out", danger: true },
            ]}
            onSelect={() => {}}
          />
        )}
      </div>

      {/* Collapse button */}
      <button
        onClick={toggleSidebar}
        className="flex items-center justify-center h-10 border-t border-[var(--border-subtle)] text-[var(--text-tertiary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-2)] transition-colors"
        aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {sidebarCollapsed ? (
          <PanelLeft className="w-4 h-4" />
        ) : (
          <PanelLeftClose className="w-4 h-4" />
        )}
      </button>
    </aside>
  );
}
