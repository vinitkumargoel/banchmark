import { useUiStore, selectNotificationsByDate } from "../../stores/ui-store";
import { Button } from "../ui/Button";
import { CheckCheck, Bell } from "lucide-react";
import clsx from "clsx";

export function NotificationsPanel() {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useUiStore();
  const groups = useUiStore(selectNotificationsByDate);
  const hasUnread = notifications.some((n) => !n.read);

  if (notifications.length === 0) {
    return (
      <div className="p-4 text-center">
        <Bell className="w-8 h-8 mx-auto mb-2 text-[var(--text-tertiary)]" />
        <p className="text-sm text-[var(--text-secondary)]">No notifications</p>
      </div>
    );
  }

  return (
    <div className="max-h-[400px] overflow-y-auto">
      <div className="flex items-center justify-between px-3 py-2 border-b border-[var(--border-subtle)]">
        <h3 className="text-sm font-semibold text-[var(--text-primary)]">Notifications</h3>
        {hasUnread && (
          <Button
            variant="ghost"
            size="sm"
            onClick={markAllNotificationsRead}
            icon={<CheckCheck className="w-3.5 h-3.5" />}
          >
            Mark all read
          </Button>
        )}
      </div>

      {(["today", "yesterday", "earlier"] as const).map((group) => {
        const items = groups[group];
        if (!items || items.length === 0) return null;

        const labels: Record<string, string> = { today: "Today", yesterday: "Yesterday", earlier: "Earlier" };

        return (
          <div key={group}>
            <p className="px-3 py-1.5 text-[11px] font-medium text-[var(--text-tertiary)] uppercase tracking-[0.06em] bg-[var(--bg-surface-2)]">
              {labels[group]}
            </p>
            {items.map((notification) => (
              <button
                key={notification.id}
                className={clsx(
                  "w-full flex items-start gap-3 px-3 py-2.5 text-left hover:bg-[var(--bg-surface-2)] transition-colors",
                  !notification.read && "bg-[var(--info-bg)]"
                )}
                onClick={() => markNotificationRead(notification.id)}
              >
                <div
                  className={clsx(
                    "w-2 h-2 rounded-full mt-1.5 shrink-0",
                    notification.read
                      ? "bg-transparent"
                      : "bg-[var(--info-fg)]"
                  )}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[var(--text-primary)] truncate">
                    {notification.title}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)] truncate">
                    {notification.message}
                  </p>
                </div>
              </button>
            ))}
          </div>
        );
      })}
    </div>
  );
}
