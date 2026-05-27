import type { ActivityEvent } from "../../types";
import { format, formatDistanceToNow } from "date-fns";
import { Avatar } from "../ui/Avatar";
import { clsx } from "clsx";
import { PEOPLE } from "../../data/people";

const EVENT_ICONS: Record<string, string> = {
  created: "●",
  updated: "○",
  status_changed: "◈",
  owner_assigned: "◎",
  comment_added: "◇",
  evidence_linked: "◆",
  evidence_removed: "◇",
  review_requested: "◎",
  approved: "✓",
  rejected: "✗",
  archived: "□",
};

interface ActivityTimelineProps {
  events: ActivityEvent[];
  className?: string;
  empty?: string;
}

export function ActivityTimeline({ events, className, empty = "No activity yet." }: ActivityTimelineProps) {
  if (events.length === 0) {
    return (
      <div className="py-8 text-center">
        <p className="text-sm text-[var(--text-tertiary)]">{empty}</p>
      </div>
    );
  }

  const sorted = [...events].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  return (
    <div className={clsx("flex flex-col", className)}>
      {sorted.map((event, i) => {
        const person = PEOPLE.find((p) => p.id === event.actorId);
        const isLast = i === sorted.length - 1;

        return (
          <div key={event.id} className="flex gap-3">
            <div className="flex flex-col items-center">
              <Avatar
                name={event.actorName}
                initials={person?.avatarInitials}
                size="xs"
              />
              {!isLast && <div className="w-px flex-1 bg-[var(--border-subtle)] mt-1" />}
            </div>
            <div className={clsx("flex-1 min-w-0 pb-4", isLast && "pb-0")}>
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-xs font-medium text-[var(--text-primary)]">
                  {event.actorName}
                  <span className="font-normal text-[var(--text-secondary)] ml-1">
                    {EVENT_ICONS[event.type] && (
                      <span className="mr-1">{EVENT_ICONS[event.type]}</span>
                    )}
                    {event.description}
                  </span>
                </p>
                <time
                  dateTime={event.timestamp}
                  title={format(new Date(event.timestamp), "MMM d, yyyy h:mm a")}
                  className="text-[10px] text-[var(--text-tertiary)] shrink-0"
                >
                  {formatDistanceToNow(new Date(event.timestamp), { addSuffix: true })}
                </time>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
