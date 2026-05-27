import { useLocation, Link } from 'react-router-dom';
import {
  LayoutDashboard, ListChecks, Shield, FileCheck, AlertTriangle,
  Building2, Search, FileWarning, FileText, GraduationCap,
  Users, BarChart3, Settings, HelpCircle,
  ChevronDown, PanelLeftClose, PanelLeft,
} from 'lucide-react';
import clsx from 'clsx';
import { useUiStore } from '../../stores/useUiStore';
import { useEntitiesStore } from '../../stores/useEntitiesStore';
import { Avatar } from '../ui/Avatar';
import { Tooltip } from '../ui/Tooltip';

const workspaceNav = [
  { to: '/app', icon: LayoutDashboard, label: 'Overview' },
  { to: '/app/tasks', icon: ListChecks, label: 'Tasks', showCount: true },
  { to: '/app/frameworks', icon: Shield, label: 'Frameworks' },
  { to: '/app/controls', icon: FileCheck, label: 'Controls' },
  { to: '/app/evidence', icon: FileText, label: 'Evidence' },
  { to: '/app/risks', icon: AlertTriangle, label: 'Risks' },
  { to: '/app/vendors', icon: Building2, label: 'Vendors' },
  { to: '/app/audits', icon: Search, label: 'Audits' },
  { to: '/app/incidents', icon: FileWarning, label: 'Incidents' },
  { to: '/app/policies', icon: FileText, label: 'Policies' },
  { to: '/app/trainings', icon: GraduationCap, label: 'Trainings' },
  { to: '/app/people', icon: Users, label: 'People' },
  { to: '/app/reports', icon: BarChart3, label: 'Reports' },
];

const adminNav = [
  { to: '/app/settings', icon: Settings, label: 'Settings' },
  { to: '/app/help', icon: HelpCircle, label: 'Help' },
];

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({ mobileOpen, onCloseMobile }: SidebarProps) {
  const location = useLocation();
  const collapsed = useUiStore((s) => s.sidebarCollapsed);
  const toggleSidebar = useUiStore((s) => s.toggleSidebar);
  const tasks = useEntitiesStore((s) => s.tasks);
  const currentUser = useEntitiesStore((s) => s.people.find((p) => p.isCurrentUser));

  const myTaskCount = currentUser ? tasks.filter((t) => t.assigneeId === currentUser.id && t.state !== 'done').length : 0;

  const isActive = (path: string) => {
    if (path === '/app') return location.pathname === '/app';
    return location.pathname.startsWith(path);
  };

  const navItem = (item: typeof workspaceNav[0]) => {
    const active = isActive(item.to);
    const content = (
      <Link
        to={item.to}
        onClick={onCloseMobile}
        className={clsx(
          'flex items-center gap-2.5 rounded-[6px] px-2.5 py-1.5 text-[13px] font-medium transition-colors',
          collapsed && !mobileOpen ? 'justify-center px-0' : '',
          active
            ? 'bg-[var(--bg-surface-2)] text-[var(--text-primary)]'
            : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)] hover:text-[var(--text-primary)]',
        )}
      >
        <item.icon className="h-4 w-4 shrink-0" />
        {(!collapsed || mobileOpen) && (
          <>
            <span className="flex-1">{item.label}</span>
            {item.showCount && myTaskCount > 0 && (
              <span className="flex items-center justify-center h-5 min-w-[20px] rounded-full bg-[var(--accent)] text-[var(--accent-fg)] text-[10px] font-medium px-1">
                {myTaskCount}
              </span>
            )}
          </>
        )}
      </Link>
    );

    if (collapsed && !mobileOpen) {
      return (
        <Tooltip key={item.to} content={item.label} side="right">
          {content}
        </Tooltip>
      );
    }

    return <div key={item.to}>{content}</div>;
  };

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Workspace switcher */}
      <div className={clsx('flex items-center gap-2 px-3 py-3', collapsed && !mobileOpen ? 'justify-center px-1' : '')}>
        <div
          className="h-6 w-6 rounded bg-[#3b82f6] flex items-center justify-center text-white text-[10px] font-bold shrink-0"
          aria-hidden="true"
        >
          H
        </div>
        {(!collapsed || mobileOpen) && (
          <div className="flex-1 min-w-0">
            <div className="text-[13px] font-medium text-[var(--text-primary)] truncate">Helix Demo, Inc.</div>
          </div>
        )}
        {(!collapsed || mobileOpen) && (
          <ChevronDown className="h-3.5 w-3.5 text-[var(--text-tertiary)] shrink-0" />
        )}
      </div>

      {/* Nav sections */}
      <div className="flex-1 overflow-y-auto px-2 space-y-1">
        {(!collapsed || mobileOpen) && (
          <div className="px-2.5 py-1.5 text-[10px] font-medium uppercase tracking-wider text-[var(--text-tertiary)]">
            Workspace
          </div>
        )}
        {workspaceNav.map((item) => navItem(item))}

        {(!collapsed || mobileOpen) && (
          <div className="px-2.5 py-1.5 mt-3 text-[10px] font-medium uppercase tracking-wider text-[var(--text-tertiary)]">
            Admin
          </div>
        )}
        {adminNav.map((item) => navItem(item))}
      </div>

      {/* Bottom section */}
      {(!collapsed || mobileOpen) && (
        <div className="px-3 py-3 border-t border-[var(--border-subtle)]">
          <div className="rounded-lg bg-[var(--bg-surface-2)] p-3 mb-3">
            <div className="text-[11px] text-[var(--text-secondary)]">Scale plan</div>
            <div className="text-[13px] font-medium text-[var(--text-primary)] tabular-nums">11,420 / 15,000 evidence items</div>
          </div>
          <div className="flex items-center gap-2">
            {currentUser && <Avatar name={currentUser.name} size="sm" />}
            <div className="flex-1 min-w-0">
              <div className="text-[13px] font-medium text-[var(--text-primary)] truncate">{currentUser?.name}</div>
              <div className="text-[11px] text-[var(--text-tertiary)]">{currentUser?.role}</div>
            </div>
            <ChevronDown className="h-3.5 w-3.5 text-[var(--text-tertiary)]" />
          </div>
        </div>
      )}

      {/* Collapse toggle */}
      <div className={clsx('px-2 py-2 border-t border-[var(--border-subtle)]', collapsed && !mobileOpen ? 'flex justify-center' : '')}>
        <button
          onClick={toggleSidebar}
          className="flex items-center gap-2 w-full rounded-[6px] px-2.5 py-1.5 text-[13px] text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)] transition-colors"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed && !mobileOpen ? (
            <PanelLeft className="h-4 w-4" />
          ) : (
            <>
              <PanelLeftClose className="h-4 w-4 shrink-0" />
              <span>Collapse</span>
            </>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={clsx(
          'hidden lg:flex flex-col h-screen border-r border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-all duration-180 shrink-0',
          collapsed ? 'w-14' : 'w-60',
        )}
      >
        {sidebarContent}
      </aside>

      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-[var(--bg-overlay)] lg:hidden"
            onClick={onCloseMobile}
          />
          <aside className="fixed inset-y-0 left-0 z-50 w-60 bg-[var(--bg-surface)] border-r border-[var(--border-subtle)] lg:hidden">
            {sidebarContent}
          </aside>
        </>
      )}
    </>
  );
}
