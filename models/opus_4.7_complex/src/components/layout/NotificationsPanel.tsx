// file: src/components/layout/NotificationsPanel.tsx
import { useNavigate } from "react-router-dom";
import { isToday, isYesterday, parseISO } from "date-fns";
import { CheckCheck, UserPlus, AtSign, CalendarClock, BadgeCheck, Activity } from "lucide-react";
import { useNotificationsStore } from "@/stores/notificationsStore";
import type { Notification, NotificationKind } from "@/types/notifications";
import { relativeTime } from "@/lib/format";
import { entityHref } from "@/lib/links";
import { cn } from "@/lib/cn";

const ICON: Record<NotificationKind, typeof Activity> = {
  assignment: UserPlus,
  mention: AtSign,
  due: CalendarClock,
  approval: BadgeCheck,
  status: Activity,
};

function bucket(at: string): "Today" | "Yesterday" | "Earlier" {
  const d = parseISO(at);
  if (isToday(d)) return "Today";
  if (isYesterday(d)) return "Yesterday";
  return "Earlier";
}

export function NotificationsPanel({ close }: { close: () => void }) {
  const navigate = useNavigate();
  const notifications = useNotificationsStore((s) => s.notifications);
  const markRead = useNotificationsStore((s) => s.markRead);
  const markAllRead = useNotificationsStore((s) => s.markAllRead);

  const groups: Array<["Today" | "Yesterday" | "Earlier", Notification[]]> = (["Today", "Yesterday", "Earlier"] as const)
    .map((g) => [g, notifications.filter((n) => bucket(n.at) === g)] as const)
    .filter(([, list]) => list.length > 0)
    .map(([g, list]) => [g, list]);

  return (
    <div className="w-80">
      <div className="flex items-center justify-between border-b border-subtle px-3 py-2">
        <p className="text-[13px] font-semibold text-primary">Notifications</p>
        <button type="button" onClick={markAllRead} className="inline-flex items-center gap-1 text-[12px] text-secondary hover:text-primary">
          <CheckCheck className="size-3.5" aria-hidden /> Mark all read
        </button>
      </div>
      <div className="max-h-96 overflow-y-auto py-1">
        {groups.map(([group, list]) => (
          <div key={group}>
            <p className="overline px-3 pb-1 pt-2 text-tertiary">{group}</p>
            {list.map((n) => {
              const Icon = ICON[n.kind];
              return (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => {
                    markRead(n.id);
                    if (n.entityType && n.entityId) navigate(entityHref(n.entityType, n.entityId));
                    close();
                  }}
                  className="flex w-full items-start gap-2.5 px-3 py-2 text-left hover:bg-surface-2"
                >
                  <span className={cn("mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-surface-2 text-secondary", !n.read && "text-info")}>
                    <Icon className="size-3.5" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-1.5">
                      <span className={cn("truncate text-[13px]", n.read ? "text-secondary" : "font-medium text-primary")}>{n.title}</span>
                      {!n.read && <span className="size-1.5 shrink-0 rounded-full bg-info" aria-label="Unread" />}
                    </span>
                    <span className="block truncate text-[12px] text-tertiary">{n.body}</span>
                    <span className="block text-[11px] text-tertiary">{relativeTime(n.at)}</span>
                  </span>
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
