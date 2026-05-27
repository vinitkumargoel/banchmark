import { useMemo } from 'react';
import { CheckCheck } from 'lucide-react';
import clsx from 'clsx';
import { useUiStore } from '../../stores/useUiStore';
import { Avatar } from '../ui/Avatar';
import { people } from '../../data/people';
import { isToday, isYesterday, format } from 'date-fns';

export function NotificationsPanel() {
  const notifications = useUiStore((s) => s.notifications);
  const markNotificationRead = useUiStore((s) => s.markNotificationRead);
  const markAllNotificationsRead = useUiStore((s) => s.markAllNotificationsRead);

  const grouped = useMemo(() => {
    const today: typeof notifications = [];
    const yesterday: typeof notifications = [];
    const earlier: typeof notifications = [];

    for (const n of notifications) {
      const date = new Date(n.createdAt);
      if (isToday(date)) today.push(n);
      else if (isYesterday(date)) yesterday.push(n);
      else earlier.push(n);
    }

    return { today, yesterday, earlier };
  }, [notifications]);

  const renderGroup = (title: string, items: typeof notifications) => {
    if (items.length === 0) return null;
    return (
      <div className="mb-2">
        <div className="px-3 py-1.5 text-[10px] font-medium uppercase tracking-wider text-[var(--text-tertiary)]">
          {title}
        </div>
        {items.map((n) => {
          const person = people.find((p) => p.id === n.entityId);
          return (
            <button
              key={n.id}
              onClick={() => markNotificationRead(n.id)}
              className={clsx(
                'flex items-start gap-2 w-full px-3 py-2 text-left hover:bg-[var(--bg-surface-2)] transition-colors',
                !n.read && 'bg-[var(--info-bg)]',
              )}
            >
              {person ? (
                <Avatar name={person.name} size="sm" />
              ) : (
                <div className="h-6 w-6 rounded-full bg-[var(--bg-surface-2)] shrink-0" />
              )}
              <div className="flex-1 min-w-0">
                <div className="text-[13px] text-[var(--text-primary)]">{n.title}</div>
                <div className="text-[11px] text-[var(--text-tertiary)]">{n.message}</div>
                <div className="text-[10px] text-[var(--text-tertiary)] mt-0.5">
                  {format(new Date(n.createdAt), 'MMM d, h:mm a')}
                </div>
              </div>
              {!n.read && (
                <div className="h-2 w-2 rounded-full bg-[var(--info-fg)] shrink-0 mt-1.5" />
              )}
            </button>
          );
        })}
      </div>
    );
  };

  return (
    <div className="w-80 max-h-96 overflow-y-auto">
      <div className="flex items-center justify-between px-3 py-2 border-b border-[var(--border-subtle)]">
        <span className="text-[13px] font-semibold text-[var(--text-primary)]">Notifications</span>
        {notifications.some((n) => !n.read) && (
          <button
            onClick={markAllNotificationsRead}
            className="flex items-center gap-1 text-[11px] text-[var(--info-fg)] hover:underline"
          >
            <CheckCheck className="h-3 w-3" />
            Mark all read
          </button>
        )}
      </div>
      {notifications.length === 0 ? (
        <div className="px-3 py-6 text-center text-[13px] text-[var(--text-tertiary)]">
          No notifications yet
        </div>
      ) : (
        <>
          {renderGroup('Today', grouped.today)}
          {renderGroup('Yesterday', grouped.yesterday)}
          {renderGroup('Earlier', grouped.earlier)}
        </>
      )}
    </div>
  );
}
