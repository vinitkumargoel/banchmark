/* file: src/components/layout/Header.tsx */

import { Sun, Moon, Monitor, Rows, Rows3, Bell, Search } from 'lucide-react';
import clsx from 'clsx';
import { useUiStore } from '../../stores/uiStore.ts';
import { IconButton } from '../ui/IconButton.tsx';
import { Avatar } from '../ui/Avatar.tsx';
import { Popover } from '../ui/Popover.tsx';
import { Menu } from '../ui/Menu.tsx';
import { Tooltip } from '../ui/Tooltip.tsx';

export function Header() {
  const { theme, density, setTheme, setDensity, notifications, markNotificationRead, markAllNotificationsRead } = useUiStore();
  const setCommandPaletteOpen = useUiStore((s) => s.setCommandPaletteOpen);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const themeIcon = theme === 'dark' ? Moon : theme === 'system' ? Monitor : Sun;
  const ThemeIcon = themeIcon;
  const DensityIcon = density === 'compact' ? Rows : Rows3;

  const userMenuItems = [
    { id: 'profile', label: 'Profile', onClick: () => {} },
    { id: 'workspace', label: 'Switch workspace', onClick: () => {} },
    { id: 'signout', label: 'Sign out', onClick: () => {} },
  ];

  return (
    <header className="h-14 flex items-center gap-3 px-4 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      {/* Spacer for breadcrumb area */}
      <div className="flex-1" />

      {/* Command palette trigger */}
      <button
        onClick={() => setCommandPaletteOpen(true)}
        className="hidden sm:flex items-center gap-2 h-8 px-3 w-[240px] lg:w-[360px] radius-input border border-[var(--border)] bg-[var(--bg-surface-2)] text-[13px] text-[var(--text-tertiary)] hover:border-[var(--border-strong)] transition-colors"
      >
        <Search size={14} />
        <span className="flex-1 text-left">Search controls, risks, vendors…</span>
        <kbd className="text-[10px] font-mono bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-[3px] px-1 text-[var(--text-tertiary)]">
          ⌘K
        </kbd>
      </button>

      <div className="flex items-center gap-1">
        {/* Theme toggle */}
        <Tooltip content={`Theme: ${theme}`}>
          <IconButton
            aria-label="Toggle theme"
            onClick={() => setTheme(theme === 'light' ? 'dark' : theme === 'dark' ? 'system' : 'light')}
          >
            <ThemeIcon size={16} />
          </IconButton>
        </Tooltip>

        {/* Density toggle */}
        <Tooltip content={`Density: ${density}`}>
          <IconButton
            aria-label="Toggle density"
            onClick={() => setDensity(density === 'compact' ? 'comfortable' : 'compact')}
          >
            <DensityIcon size={16} />
          </IconButton>
        </Tooltip>

        {/* Notifications */}
        <Popover
          trigger={
            <IconButton aria-label={`Notifications (${unreadCount} unread)`} className="relative">
              <Bell size={16} />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[var(--danger-fg)] text-white text-[9px] font-bold flex items-center justify-center">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </IconButton>
          }
          align="end"
          className="w-[360px] p-0"
        >
          <div className="flex items-center justify-between px-3 py-2 border-b border-[var(--border-subtle)]">
            <span className="text-[13px] font-semibold text-[var(--text-primary)]">Notifications</span>
            {unreadCount > 0 && (
              <button
                onClick={markAllNotificationsRead}
                className="text-[11px] text-[var(--accent)] hover:underline"
              >
                Mark all read
              </button>
            )}
          </div>
          <div className="max-h-[300px] overflow-y-auto">
            {notifications.slice(0, 15).map((n) => (
              <div
                key={n.id}
                className={clsx(
                  'flex items-start gap-2 px-3 py-2 cursor-pointer hover:bg-[var(--bg-surface-2)]',
                  !n.read && 'border-l-2 border-l-[var(--accent)]',
                )}
                onClick={() => markNotificationRead(n.id)}
              >
                <div className="flex-1 min-w-0">
                  <p className={clsx('text-[13px]', n.read ? 'text-[var(--text-secondary)]' : 'text-[var(--text-primary)] font-medium')}>
                    {n.message}
                  </p>
                  <p className="text-[11px] text-[var(--text-tertiary)] mt-0.5">
                    {formatRelativeTime(n.createdAt)}
                  </p>
                </div>
              </div>
            ))}
            {notifications.length === 0 && (
              <div className="p-4 text-[13px] text-[var(--text-tertiary)] text-center">No notifications</div>
            )}
          </div>
        </Popover>

        {/* User menu */}
        <Menu
          trigger={
            <button className="flex items-center gap-2 pl-2 pr-1 py-1 rounded-[6px] hover:bg-[var(--bg-surface-2)]">
              <Avatar name="Elena Voss" size="sm" />
            </button>
          }
          items={userMenuItems}
        />
      </div>
    </header>
  );
}

function formatRelativeTime(timestamp: number): string {
  const diff = Date.now() - timestamp;
  const minutes = Math.floor(diff / 60000);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(timestamp).toLocaleDateString();
}