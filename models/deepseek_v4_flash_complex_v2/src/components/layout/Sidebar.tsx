/* file: src/components/layout/Sidebar.tsx */

import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import clsx from 'clsx';
import {
  LayoutDashboard, Shield, ShieldCheck, FileSearch,
  AlertTriangle, Building2, ClipboardCheck, AlertCircle, FileText,
  GraduationCap, CheckSquare, Users, BarChart3, Settings, HelpCircle,
  ChevronLeft, ChevronRight, ChevronDown,
} from 'lucide-react';
import { useUiStore } from '../../stores/uiStore.ts';
import { useEntitiesStore } from '../../stores/entitiesStore.ts';
import { Tooltip } from '../ui/Tooltip.tsx';
import { Avatar } from '../ui/Avatar.tsx';

const navGroups = [
  {
    label: 'WORKSPACE',
    items: [
      { path: '/app', icon: LayoutDashboard, label: 'Overview', exact: true },
      { path: '/app/tasks', icon: CheckSquare, label: 'Tasks', badge: true },
      { path: '/app/frameworks', icon: Shield, label: 'Frameworks' },
      { path: '/app/controls', icon: ShieldCheck, label: 'Controls' },
      { path: '/app/evidence', icon: FileSearch, label: 'Evidence' },
      { path: '/app/risks', icon: AlertTriangle, label: 'Risks' },
      { path: '/app/vendors', icon: Building2, label: 'Vendors' },
      { path: '/app/audits', icon: ClipboardCheck, label: 'Audits' },
      { path: '/app/incidents', icon: AlertCircle, label: 'Incidents' },
      { path: '/app/policies', icon: FileText, label: 'Policies' },
      { path: '/app/trainings', icon: GraduationCap, label: 'Trainings' },
      { path: '/app/people', icon: Users, label: 'People' },
      { path: '/app/reports', icon: BarChart3, label: 'Reports' },
    ],
  },
  {
    label: 'ADMIN',
    items: [
      { path: '/app/settings', icon: Settings, label: 'Settings' },
      { path: '/app/help', icon: HelpCircle, label: 'Help' },
    ],
  },
];

const currentUser = { id: 'P-001', name: 'Elena Voss', role: 'Head of Security' };

export function Sidebar() {
  const { sidebarCollapsed, toggleSidebar } = useUiStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const myTasksCount = useEntitiesStore((s) => s.tasks.filter((t) => t.assigneeId === 'P-001' && t.state !== 'done').length);
  const location = useLocation();

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) setMobileOpen(false);
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  const navContent = (
    <div className={clsx('flex flex-col h-full bg-[var(--bg-surface)] border-r border-[var(--border-subtle)] transition-[width] duration-180 overflow-hidden', sidebarCollapsed ? 'w-14' : 'w-60')}>
      {/* Workspace switcher */}
      <div className={clsx('flex items-center border-b border-[var(--border-subtle)]', sidebarCollapsed ? 'justify-center p-3' : 'px-4 py-3 gap-3')}>
        <div className="w-6 h-6 rounded-[6px] bg-[var(--accent)] flex items-center justify-center text-[11px] font-bold text-[var(--accent-fg)] flex-shrink-0">
          H
        </div>
        {!sidebarCollapsed && (
          <>
            <div className="flex-1 min-w-0">
              <div className="text-[13px] font-medium text-[var(--text-primary)] truncate">Helix Demo, Inc.</div>
            </div>
            <ChevronDown size={14} className="text-[var(--text-tertiary)] flex-shrink-0" />
          </>
        )}
      </div>

      {/* Nav items */}
      <div className="flex-1 overflow-y-auto py-2">
        {navGroups.map((group) => (
          <div key={group.label} className="mb-2">
            {!sidebarCollapsed && (
              <div className="px-4 py-1.5 text-[11px] font-medium tracking-[0.06em] text-[var(--text-tertiary)] uppercase">
                {group.label}
              </div>
            )}
            {group.items.map((item) => {
              const isActive = item.exact
                ? location.pathname === item.path
                : location.pathname.startsWith(item.path);
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={clsx(
                    'flex items-center gap-3 mx-1.5 px-2.5 py-1.5 rounded-[6px] text-[13px] font-medium transition-colors relative',
                    isActive
                      ? 'bg-[var(--bg-surface-2)] text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)] hover:text-[var(--text-primary)]',
                  )}
                >
                  <Icon size={18} strokeWidth={isActive ? 2 : 1.5} className="flex-shrink-0" />
                  {!sidebarCollapsed && (
                    <>
                      <span className="flex-1 truncate">{item.label}</span>
                      {item.badge && myTasksCount > 0 && (
                        <span className="flex items-center justify-center h-5 min-w-5 px-1 rounded-full bg-[var(--accent)] text-[10px] font-bold text-[var(--accent-fg)]">
                          {myTasksCount}
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>
        ))}
      </div>

      {/* Usage card */}
      {!sidebarCollapsed && (
        <div className="px-4 py-2 border-t border-[var(--border-subtle)]">
          <div className="bg-[var(--bg-surface-2)] rounded-[6px] p-2.5">
            <div className="text-[11px] text-[var(--text-tertiary)]">Scale plan</div>
            <div className="text-[12px] text-[var(--text-secondary)] font-medium tabular-nums mt-0.5">
              11,420 / 15,000 evidence items
            </div>
            <div className="h-1.5 bg-[var(--border-subtle)] rounded-full mt-1.5 overflow-hidden">
              <div className="h-full bg-[var(--accent)] rounded-full" style={{ width: '76%' }} />
            </div>
          </div>
        </div>
      )}

      {/* User row */}
      <div className={clsx('border-t border-[var(--border-subtle)]', sidebarCollapsed ? 'p-2' : 'p-3')}>
        {sidebarCollapsed ? (
          <Tooltip content={currentUser.name}>
            <div className="flex justify-center cursor-pointer">
              <Avatar name={currentUser.name} size="sm" />
            </div>
          </Tooltip>
        ) : (
          <div className="flex items-center gap-2.5 cursor-pointer hover:bg-[var(--bg-surface-2)] rounded-[6px] p-1.5 -mx-0.5">
            <Avatar name={currentUser.name} size="sm" />
            <div className="flex-1 min-w-0">
              <div className="text-[13px] font-medium text-[var(--text-primary)] truncate">{currentUser.name}</div>
              <div className="text-[11px] text-[var(--text-tertiary)] truncate">{currentUser.role}</div>
            </div>
            <ChevronDown size={14} className="text-[var(--text-tertiary)] flex-shrink-0" />
          </div>
        )}
      </div>

      {/* Collapse button */}
      <button
        onClick={toggleSidebar}
        className="absolute -right-3 top-1/2 w-6 h-6 rounded-full bg-[var(--bg-surface)] border border-[var(--border)] flex items-center justify-center text-[var(--text-tertiary)] hover:text-[var(--text-primary)] shadow-overlay max-md:hidden"
        aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {sidebarCollapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="relative hidden md:block">{navContent}</aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-[var(--bg-overlay)]" onClick={() => setMobileOpen(false)} />
          <div className="relative w-64 h-full">{navContent}</div>
        </div>
      )}
    </>
  );
}

export function useSidebarMobile() {
  const [mobileOpen, setMobileOpen] = useState(false);
  return { mobileOpen, setMobileOpen };
}