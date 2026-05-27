import { formatDistanceToNow, isToday, isYesterday } from "date-fns";
import { useNotificationsStore } from "../../stores/notifications";
import { Button } from "../ui";

export function NotificationsPanel() {
  const notifications = useNotificationsStore((state) => state.notifications);
  const markRead = useNotificationsStore((state) => state.markRead);
  const markAllRead = useNotificationsStore((state) => state.markAllRead);
  return (
    <div className="grid gap-3">
      <div className="flex items-center justify-between">
        <strong>Notifications</strong>
        <Button size="sm" variant="ghost" onClick={markAllRead}>Mark all read</Button>
      </div>
      {["Today", "Yesterday", "Earlier"].map((group) => (
        <div key={group} className="grid gap-1">
          <div className="label">{group}</div>
          {notifications.filter((item) => groupFor(item.createdAt) === group).map((item) => (
            <button key={item.id} type="button" onClick={() => markRead(item.id)} className="rounded-md p-2 text-left hover:bg-[var(--bg-surface-2)]">
              <div className="flex items-center justify-between gap-2"><span className={item.read ? "text-[var(--text-secondary)]" : "font-semibold"}>{item.title}</span><span className="text-xs text-[var(--text-tertiary)]">{formatDistanceToNow(new Date(item.createdAt), { addSuffix: true })}</span></div>
              <p className="text-xs text-[var(--text-secondary)]">{item.body}</p>
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}

function groupFor(value: string): "Today" | "Yesterday" | "Earlier" {
  const date = new Date(value);
  if (isToday(date)) return "Today";
  if (isYesterday(date)) return "Yesterday";
  return "Earlier";
}
