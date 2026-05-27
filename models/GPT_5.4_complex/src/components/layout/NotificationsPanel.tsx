import { useMemo } from "react";
import { formatRelative } from "@/lib/format";
import { useUiStore } from "@/stores/ui-store";
import { Button } from "@/components/ui/Button";

export function NotificationsPanel() {
  const notifications = useUiStore((state) => state.notifications);
  const markRead = useUiStore((state) => state.markNotificationRead);
  const markAll = useUiStore((state) => state.markAllNotificationsRead);

  const grouped = useMemo(() => {
    return {
      Today: notifications.slice(0, 3),
      Yesterday: notifications.slice(3, 6),
      Earlier: notifications.slice(6),
    };
  }, [notifications]);

  return (
    <div className="grid gap-3">
      <div className="flex items-center justify-between">
        <div className="title-section">Notifications</div>
        <Button tone="ghost" onClick={markAll}>
          Mark all read
        </Button>
      </div>
      {Object.entries(grouped).map(([label, items]) => (
        <div key={label} className="grid gap-2">
          <div className="label">{label}</div>
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => markRead(item.id)}
              className="rounded-[var(--radius-control)] border border-[var(--border-subtle)] px-3 py-2 text-left hover:bg-[var(--bg-surface-2)]"
            >
              <div className="text-sm font-medium">{item.title}</div>
              <div className="text-sm text-[var(--text-secondary)]">{item.body}</div>
              <div className="mt-1 text-xs text-[var(--text-tertiary)]">{formatRelative(item.createdAt)}</div>
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}
