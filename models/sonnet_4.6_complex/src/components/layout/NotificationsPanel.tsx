import { Bell, Check } from "lucide-react";
import { clsx } from "clsx";
import { format, isToday, isYesterday } from "date-fns";
import { useUiStore } from "../../stores/uiStore";
import type { Notification } from "../../stores/uiStore";
import { Popover } from "../ui/Popover";
import { Button } from "../ui/Button";
import { IconButton } from "../ui/IconButton";

function groupByDate(notifications: Notification[]): Map<string, Notification[]> {
  const groups = new Map<string, Notification[]>();
  for (const n of notifications) {
    const date = new Date(n.timestamp);
    let key: string;
    if (isToday(date)) key = "Today";
    else if (isYesterday(date)) key = "Yesterday";
    else key = format(date, "MMM d");
    const existing = groups.get(key) ?? [];
    existing.push(n);
    groups.set(key, existing);
  }
  return groups;
}

export function NotificationsPanel() {
  const { notifications, markNotificationRead, markAllRead } = useUiStore();
  const unreadCount = notifications.filter((n) => !n.read).length;
  const grouped = groupByDate(notifications);

  return (
    <Popover
      align="end"
      contentClassName="w-80"
      trigger={(open, setOpen) => (
        <div className="relative">
          <IconButton
            aria-label={`Notifications (${unreadCount} unread)`}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            active={open}
          >
            <Bell size={16} />
          </IconButton>
          {unreadCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 flex items-center justify-center text-[9px] font-bold rounded-full bg-[var(--danger-fg)] text-white pointer-events-none">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
        </div>
      )}
      content={(close) => (
        <div className="flex flex-col">
          <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border-subtle)]">
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">Notifications</h3>
            {unreadCount > 0 && (
              <button
                onClick={markAllRead}
                className="text-xs text-[var(--link)] hover:underline flex items-center gap-1"
              >
                <Check size={12} /> Mark all read
              </button>
            )}
          </div>

          <div className="max-h-80 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="px-4 py-8 text-center">
                <p className="text-sm text-[var(--text-tertiary)]">No notifications</p>
              </div>
            ) : (
              Array.from(grouped.entries()).map(([date, items]) => (
                <div key={date}>
                  <p className="px-4 py-2 text-[10px] font-semibold text-[var(--text-tertiary)] uppercase tracking-wide bg-[var(--bg-surface-2)]">
                    {date}
                  </p>
                  {items.map((n) => (
                    <button
                      key={n.id}
                      onClick={() => { markNotificationRead(n.id); close(); }}
                      className={clsx(
                        "w-full flex gap-3 px-4 py-3 text-left hover:bg-[var(--bg-surface-2)] transition-colors border-b border-[var(--border-subtle)] last:border-0",
                        !n.read && "bg-[var(--info-bg)]/30"
                      )}
                    >
                      {!n.read && (
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--focus-ring)] shrink-0" />
                      )}
                      <div className={clsx("flex-1 min-w-0", n.read && "ml-3.5")}>
                        <p className="text-sm font-medium text-[var(--text-primary)] truncate">{n.title}</p>
                        <p className="text-xs text-[var(--text-tertiary)] mt-0.5 truncate">{n.description}</p>
                        <p className="text-[10px] text-[var(--text-tertiary)] mt-1">
                          {format(new Date(n.timestamp), "h:mm a")}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              ))
            )}
          </div>

          <div className="px-4 py-3 border-t border-[var(--border-subtle)]">
            <Button variant="ghost" size="sm" fullWidth onClick={close}>
              View all activity
            </Button>
          </div>
        </div>
      )}
    />
  );
}
