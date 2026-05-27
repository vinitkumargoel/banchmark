// file: src/components/grc/ActivityTimeline.tsx
import { Avatar } from "@/components/ui";
import type { ActivityEvent } from "@/types/core";
import type { Person } from "@/types/people";
import { relativeTime } from "@/lib/format";

interface ActivityTimelineProps {
  events: ActivityEvent[];
  peopleMap: Map<string, Person>;
  limit?: number;
}

export function ActivityTimeline({ events, peopleMap, limit }: ActivityTimelineProps) {
  const sorted = [...events].sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime());
  const items = limit ? sorted.slice(0, limit) : sorted;
  if (items.length === 0) return <p className="text-[13px] text-tertiary">No activity yet.</p>;
  return (
    <ol className="relative space-y-4 before:absolute before:bottom-2 before:left-[11px] before:top-2 before:w-px before:bg-subtle">
      {items.map((e) => {
        const actor = peopleMap.get(e.actorId);
        return (
          <li key={e.id} className="relative flex gap-3">
            <Avatar name={actor?.name ?? "System"} size="xs" decorative className="z-10 ring-2 ring-surface" />
            <div className="min-w-0 flex-1 pt-0.5">
              <p className="text-[13px] text-secondary">
                <span className="font-medium text-primary">{actor?.name ?? "System"}</span> {e.summary}
              </p>
              <time className="text-[11px] text-tertiary">{relativeTime(e.at)}</time>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
