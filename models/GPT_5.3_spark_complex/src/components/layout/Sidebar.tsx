import { Link, useLocation } from 'react-router-dom';
import { useMemo } from 'react';
import { useEntitiesStore } from '@/stores/entities';
import { useUiStore } from '@/stores/ui';
import { Avatar } from '@/components/ui/Avatar';
import { Menu } from 'lucide-react';
import { Tooltip } from '@/components/ui/Tooltip';

const workspaceItems = [
  { to: '/app', label: 'Overview', icon: 'layout-dashboard' },
  { to: '/app/tasks', label: 'Tasks', icon: 'check-square' },
  { to: '/app/frameworks', label: 'Frameworks', icon: 'layers' },
  { to: '/app/controls', label: 'Controls', icon: 'list-checks' },
  { to: '/app/evidence', label: 'Evidence', icon: 'file-check' },
  { to: '/app/risks', label: 'Risks', icon: 'alert-triangle' },
  { to: '/app/vendors', label: 'Vendors', icon: 'building-2' },
  { to: '/app/audits', label: 'Audits', icon: 'shield-check' },
  { to: '/app/incidents', label: 'Incidents', icon: 'octagon-x' },
  { to: '/app/policies', label: 'Policies', icon: 'book-open' },
  { to: '/app/trainings', label: 'Trainings', icon: 'graduation-cap' },
  { to: '/app/people', label: 'People', icon: 'users' },
  { to: '/app/reports', label: 'Reports', icon: 'bar-chart' },
];

const adminItems = [
  { to: '/app/settings', label: 'Settings', icon: 'settings' },
  { to: '/app/settings', label: 'Help', icon: 'help-circle' },
];

function renderIcon(name: string) {
  return <span className="h-4 w-4" />;
}

export function Sidebar() {
  const location = useLocation();
  const collapsed = useUiStore((state) => state.sidebarCollapsed);
  const mobileOpen = useUiStore((state) => state.isMobileSidebarOpen);
  const setMobile = useUiStore((state) => state.setSidebarOpen);
  const taskList = useEntitiesStore((state) => state.tasks);
  const tasks = useMemo(() => Object.values(taskList).filter((task) => task.ownerId === 'person-01' && task.state !== 'done').length, [taskList]);

  const sections = useMemo(() => [
    ...workspaceItems,
  ], []);

  return (
    <aside
      className="h-full border-r border-[var(--border)] bg-[var(--bg-surface)]"
      style={{ width: collapsed ? 56 : 240 }}
      aria-label="Primary"
    >
      <div className="flex h-full flex-col">
        <button
          className="p-2 text-left text-xs text-[var(--text-tertiary)]"
          onClick={() => setMobile(false)}
        >
          Helix Demo, Inc.
        </button>
        <nav className="space-y-1 px-1 text-sm">
          <div className="px-2 py-2 text-[11px] uppercase tracking-[0.06em] text-[var(--text-tertiary)]">Workspace</div>
          {sections.map((item) => {
            const active = location.pathname === item.to || location.pathname.startsWith(`${item.to}/`);
            const label = item.label === 'Tasks' ? `Tasks (${tasks})` : item.label;
            const content = (
              <Link
                key={item.to + item.label}
                to={item.to}
                onClick={() => setMobile(false)}
                className={
                  active
                    ? 'flex items-center rounded bg-[var(--bg-surface-2)] p-2 text-[var(--text-primary)]'
                    : 'flex items-center rounded p-2 text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)]'
                }
              >
                {renderIcon(item.icon)}
                {!collapsed ? <span className="ml-2">{label}</span> : null}
              </Link>
            );
            if (collapsed && !mobileOpen) {
              return <Tooltip key={item.to + item.label} label={item.label}>{content}</Tooltip>;
            }
            return content;
          })}
          <div className="px-2 py-2 text-[11px] uppercase tracking-[0.06em] text-[var(--text-tertiary)]">Admin</div>
          {adminItems.map((item) => {
            const active = location.pathname === item.to;
            const content = (
              <Link
                key={item.to + item.label}
                to={item.to}
                onClick={() => setMobile(false)}
                className={
                  active
                    ? 'flex items-center rounded bg-[var(--bg-surface-2)] p-2 text-[var(--text-primary)]'
                    : 'flex items-center rounded p-2 text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)]'
                }
              >
                {renderIcon(item.icon)}
                {!collapsed ? <span className="ml-2">{item.label}</span> : null}
              </Link>
            );
            if (collapsed && !mobileOpen) {
              return <Tooltip key={item.to + item.label} label={item.label}>{content}</Tooltip>;
            }
            return content;
          })}
        </nav>
        <div className="mt-auto p-2">
          <div className="rounded border border-[var(--border)] bg-[var(--bg-surface-2)] p-2 text-xs">
            <div className="text-[var(--text-tertiary)]">Scale plan</div>
            <div className="text-[var(--text-secondary)]">11,420 / 15,000 evidence items</div>
          </div>
          <div className="mt-2 flex items-center justify-between rounded border border-[var(--border)] bg-[var(--bg-surface)] p-2 text-xs">
            <div className="flex items-center gap-2">
              <Avatar name="Elena Mercer" size={24} />
              {!collapsed ? <span>Elena Mercer</span> : null}
            </div>
            {!collapsed ? <Menu className="h-4" /> : null}
          </div>
        </div>
      </div>
    </aside>
  );
}
