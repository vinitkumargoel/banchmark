import { Menu, Moon, Search, Sun, Laptop, Bell } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShortcut } from '@/hooks/useKeyboardShortcut';
import { useUiStore } from '@/stores/ui';
import { useNotificationsStore } from '@/stores/notifications';
import { Popover } from '@/components/ui/Popover';
import { useState } from 'react';

interface HeaderProps {
  onOpenPalette: () => void;
}

const breadcrumb = {
  '/app': 'Overview',
  '/app/frameworks': 'Frameworks',
  '/app/controls': 'Controls',
};

export function Header({ onOpenPalette }: HeaderProps) {
  const theme = useUiStore((state) => state.theme);
  const density = useUiStore((state) => state.density);
  const setTheme = useUiStore((state) => state.setTheme);
  const setDensity = useUiStore((state) => state.setDensity);
  const toggleSidebar = useUiStore((state) => state.toggleSidebar);
  const notifications = useNotificationsStore((state) => state.notifications);
  const markRead = useNotificationsStore((state) => state.markRead);
  const markAllRead = useNotificationsStore((state) => state.markAllRead);
  const unreadCount = notifications.filter((item) => !item.read).length;
  const [menuOpen, setMenuOpen] = useState(false);
  const [anchor, setAnchor] = useState({ x: 0, y: 0 });

  useShortcut([
    {
      key: 'k',
      meta: true,
      action: () => {
        onOpenPalette();
      },
    },
  ]);

  return (
    <header className="h-14 border-b border-[var(--border)] bg-[var(--bg-surface)] px-3">
      <div className="flex h-full items-center gap-3">
        <button onClick={toggleSidebar} className="md:hidden" aria-label="Toggle sidebar">
          <Menu className="h-5 w-5" />
        </button>
        <div className="text-sm text-[var(--text-secondary)]">{breadcrumb['/app']}</div>
        <button
          type="button"
          onClick={() => {
            onOpenPalette();
          }}
          className="ml-6 hidden w-[260px] items-center justify-between rounded border border-[var(--border)] bg-[var(--bg-surface-2)] px-3 py-1.5 text-xs text-[var(--text-secondary)] md:flex"
        >
          <span>Search controls, risks, vendors… ⌘K</span>
          <Search className="h-4 w-4" />
        </button>
        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTheme(theme === 'dark' ? 'light' : theme === 'light' ? 'system' : 'dark')}
            aria-label="Theme"
            className="h-8 w-8 rounded-md border border-[var(--border)]"
          >
            {theme === 'dark' ? <Moon className="h-4 w-4" /> : theme === 'light' ? <Sun className="h-4 w-4" /> : <Laptop className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setDensity(density === 'compact' ? 'comfortable' : 'compact')}
            aria-label="Density"
            className="h-8 w-8 rounded-md border border-[var(--border)]"
          >
            {density === 'compact' ? '☷' : '▤'}
          </button>
          <button
            type="button"
            aria-label="Notifications"
            onClick={(event) => {
              setAnchor({
                x: event.currentTarget.getBoundingClientRect().left,
                y: event.currentTarget.getBoundingClientRect().bottom + 8,
              });
              setMenuOpen((prev) => !prev);
            }}
            className="relative h-8 w-8 rounded-md border border-[var(--border)]"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 ? (
              <span className="absolute -right-1 -top-1 rounded-full bg-[var(--danger-fg)] px-1 text-[10px] text-white">
                {unreadCount}
              </span>
            ) : null}
          </button>
          <Link to="/app/settings" className="text-sm font-semibold text-[var(--text-secondary)]">Sign in</Link>
        </div>
      </div>
      <Popover
        open={menuOpen}
        anchor={anchor}
        onClose={() => setMenuOpen(false)}
      >
        <div className="space-y-1 text-sm">
          <div className="mb-2 flex items-center justify-between px-2">
            <span>Notifications</span>
            <button onClick={markAllRead} className="text-xs text-[var(--text-secondary)]">Mark all</button>
          </div>
          {notifications.length === 0 ? <div className="px-2 text-xs">No notifications</div> : null}
          {notifications.map((notification) => (
            <button
              key={notification.id}
              onClick={() => markRead(notification.id)}
              className={
                notification.read
                  ? 'flex w-full flex-col items-start rounded p-2 text-left text-xs'
                  : 'flex w-full flex-col items-start rounded bg-[var(--bg-surface-2)] p-2 text-left text-xs'
              }
            >
              <span>{notification.message}</span>
              <span className="text-[10px] text-[var(--text-tertiary)]">{notification.entityType} · {notification.entityId}</span>
            </button>
          ))}
        </div>
      </Popover>
    </header>
  );
}
