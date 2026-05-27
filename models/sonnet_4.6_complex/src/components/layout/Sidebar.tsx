import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard, ShieldCheck, FileCheck, AlertTriangle,
  Building2, ClipboardList, Siren, FileText, CheckSquare,
  Users, GraduationCap, BarChart3, Settings, ChevronRight,
  ChevronLeft, Hexagon,
} from "lucide-react";
import { clsx } from "clsx";
import { useUiStore } from "../../stores/uiStore";
import { Avatar } from "../ui/Avatar";
import { CURRENT_USER } from "../../data/people";
import { Tooltip } from "../ui/Tooltip";

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Overview", href: "/app", icon: LayoutDashboard },
  { label: "Controls", href: "/app/controls", icon: ShieldCheck },
  { label: "Frameworks", href: "/app/frameworks", icon: ClipboardList },
  { label: "Evidence", href: "/app/evidence", icon: FileCheck },
  { label: "Risks", href: "/app/risks", icon: AlertTriangle },
  { label: "Vendors", href: "/app/vendors", icon: Building2 },
  { label: "Audits", href: "/app/audits", icon: ClipboardList },
  { label: "Incidents", href: "/app/incidents", icon: Siren },
  { label: "Policies", href: "/app/policies", icon: FileText },
  { label: "Tasks", href: "/app/tasks", icon: CheckSquare },
  { label: "People", href: "/app/people", icon: Users },
  { label: "Trainings", href: "/app/trainings", icon: GraduationCap },
  { label: "Reports", href: "/app/reports", icon: BarChart3 },
];

export function Sidebar({ mobile = false, onClose }: { mobile?: boolean; onClose?: () => void }) {
  const { sidebarCollapsed, toggleSidebar } = useUiStore();
  const location = useLocation();
  const collapsed = !mobile && sidebarCollapsed;

  function isActive(href: string) {
    if (href === "/app") return location.pathname === "/app" || location.pathname === "/app/";
    return location.pathname.startsWith(href);
  }

  return (
    <aside
      className={clsx(
        "flex flex-col h-full bg-[var(--bg-surface)] border-r border-[var(--border-subtle)]",
        "transition-[width] duration-200 ease-in-out overflow-hidden shrink-0",
        collapsed ? "w-14" : "w-60"
      )}
      aria-label="Navigation"
    >
      {/* Header */}
      <div className={clsx("flex items-center h-14 px-3 border-b border-[var(--border-subtle)] shrink-0", collapsed ? "justify-center" : "justify-between")}>
        {!collapsed && (
          <div className="flex items-center gap-2">
            <Hexagon size={20} className="text-[var(--accent)] shrink-0" />
            <span className="font-bold text-sm text-[var(--text-primary)] tracking-tight">HelixGRC</span>
          </div>
        )}
        {collapsed && <Hexagon size={20} className="text-[var(--accent)]" />}
        {!mobile && (
          <button
            onClick={toggleSidebar}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="text-[var(--text-tertiary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-2)] p-1 rounded-[4px] transition-colors"
          >
            {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
          </button>
        )}
        {mobile && onClose && (
          <button onClick={onClose} aria-label="Close sidebar" className="text-[var(--text-tertiary)] hover:text-[var(--text-primary)] p-1 rounded-[4px]">
            <ChevronLeft size={14} />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-2 py-3 space-y-0.5">
        {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
          const active = isActive(href);
          const item = (
            <NavLink
              to={href}
              end={href === "/app"}
              onClick={mobile ? onClose : undefined}
              className={clsx(
                "flex items-center gap-2.5 rounded-[6px] font-medium text-sm transition-colors duration-100",
                collapsed ? "h-9 w-9 justify-center px-0 mx-auto" : "h-8 px-2.5",
                active
                  ? "bg-[var(--bg-surface-2)] text-[var(--text-primary)]"
                  : "text-[var(--text-tertiary)] hover:bg-[var(--bg-surface-2)] hover:text-[var(--text-secondary)]"
              )}
            >
              <Icon size={16} className="shrink-0" />
              {!collapsed && <span>{label}</span>}
            </NavLink>
          );

          return collapsed ? (
            <Tooltip key={href} content={label} side="right">
              {item}
            </Tooltip>
          ) : (
            <div key={href}>{item}</div>
          );
        })}
      </nav>

      {/* Footer */}
      <div className={clsx("border-t border-[var(--border-subtle)] p-3 shrink-0", collapsed && "flex justify-center")}>
        {!collapsed ? (
          <div className="flex items-center gap-2.5">
            <Avatar name={CURRENT_USER.name} initials={CURRENT_USER.avatarInitials} size="sm" />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-[var(--text-primary)] truncate">{CURRENT_USER.name}</p>
              <p className="text-[10px] text-[var(--text-tertiary)] truncate">{CURRENT_USER.role}</p>
            </div>
            <NavLink to="/app/settings" aria-label="Settings">
              <Settings size={14} className="text-[var(--text-tertiary)] hover:text-[var(--text-primary)]" />
            </NavLink>
          </div>
        ) : (
          <Tooltip content="Settings" side="right">
            <NavLink to="/app/settings" aria-label="Settings" className="flex">
              <Avatar name={CURRENT_USER.name} initials={CURRENT_USER.avatarInitials} size="sm" />
            </NavLink>
          </Tooltip>
        )}
      </div>
    </aside>
  );
}
