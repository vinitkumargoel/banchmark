import { Sun, Moon, Monitor, Bell, Rows3 } from 'lucide-react';
import { useUiStore, type Theme } from '../../stores/useUiStore';
import { useEntitiesStore } from '../../stores/useEntitiesStore';
import { Breadcrumb } from './Breadcrumb';
import { NotificationsPanel } from './NotificationsPanel';
import { Popover } from '../ui/Popover';
import { Avatar } from '../ui/Avatar';
import { Menu } from '../ui/Menu';
import { IconButton } from '../ui/IconButton';

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const theme = useUiStore((s) => s.theme);
  const setTheme = useUiStore((s) => s.setTheme);
  const density = useUiStore((s) => s.density);
  const setDensity = useUiStore((s) => s.setDensity);
  const setCommandPaletteOpen = useUiStore((s) => s.setCommandPaletteOpen);
  const notifications = useUiStore((s) => s.notifications);
  const currentUser = useEntitiesStore((s) => s.people.find((p) => p.isCurrentUser));

  const unreadCount = notifications.filter((n) => !n.read).length;

  const themeIcon = theme === 'dark' ? <Moon className="h-4 w-4" /> : theme === 'system' ? <Monitor className="h-4 w-4" /> : <Sun className="h-4 w-4" />;
  const nextTheme: Theme = theme === 'light' ? 'dark' : theme === 'dark' ? 'system' : 'light';

  const userMenuItems = [
    { id: 'profile', label: 'Profile' },
    { id: 'workspace', label: 'Switch workspace' },
    { id: 'divider', label: '', divider: true },
    { id: 'signout', label: 'Sign out' },
  ];

  return (
    <header className="h-14 flex items-center gap-3 px-4 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] shrink-0">
      {/* Mobile hamburger */}
      <button
        onClick={onMenuClick}
        className="lg:hidden p-1.5 rounded-[6px] text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)]"
        aria-label="Open menu"
      >
        <Rows3 className="h-4 w-4" />
      </button>

      {/* Breadcrumb */}
      <div className="flex-1 min-w-0">
        <Breadcrumb />
      </div>

      {/* Command palette trigger */}
      <button
        onClick={() => setCommandPaletteOpen(true)}
        className="hidden sm:flex items-center gap-2 h-8 w-64 lg:w-80 rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface-2)] px-3 text-[13px] text-[var(--text-tertiary)] hover:border-[var(--border-strong)] transition-colors"
      >
        <span className="flex-1 text-left">Search controls, risks, vendors…</span>
        <kbd className="text-[10px] font-mono px-1 py-0.5 rounded border border-[var(--border)] bg-[var(--bg-surface)]">⌘K</kbd>
      </button>

      {/* Right actions */}
      <div className="flex items-center gap-1">
        {/* Theme toggle */}
        <IconButton
          aria-label={`Theme: ${theme}. Click to switch to ${nextTheme}`}
          onClick={() => setTheme(nextTheme)}
          size="sm"
        >
          {themeIcon}
        </IconButton>

        {/* Density toggle */}
        <IconButton
          aria-label={`Density: ${density}. Click to toggle`}
          onClick={() => setDensity(density === 'comfortable' ? 'compact' : 'comfortable')}
          size="sm"
        >
          <Rows3 className="h-4 w-4" />
        </IconButton>

        {/* Notifications */}
        <Popover
          trigger={
            <button className="relative p-1.5 rounded-[6px] text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)] transition-colors">
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 h-4 min-w-[16px] rounded-full bg-[var(--danger-fg)] text-white text-[9px] font-medium flex items-center justify-center px-1">
                  {unreadCount}
                </span>
              )}
            </button>
          }
        >
          <NotificationsPanel />
        </Popover>

        {/* User menu */}
        {currentUser && (
          <Menu
            trigger={
              <button className="flex items-center gap-1.5 p-1 rounded-[6px] hover:bg-[var(--bg-surface-2)] transition-colors">
                <Avatar name={currentUser.name} size="sm" />
              </button>
            }
            items={userMenuItems}
            onSelect={(id) => {
              if (id === 'signout') {
                // Handle sign out
              }
            }}
          />
        )}
      </div>
    </header>
  );
}
