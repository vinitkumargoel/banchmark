import { Avatar } from "@/components/ui/Avatar";
import { Card } from "@/components/ui/Card";
import { formatRelative } from "@/lib/format";
import { useEntitiesStore } from "@/stores/entities-store";
import type { ActivityEvent } from "@/types/domain";

export function ActivityFeed({ items }: { items: ActivityEvent[] }) {
  const people = useEntitiesStore((state) => state.people);
  return (
    <Card className="grid gap-3">
      {items.map((item) => {
        const actor = people[item.actorId];
        return (
          <div key={item.id} className="flex items-start gap-3">
            <Avatar name={actor?.name ?? "System"} size={28} />
            <div className="min-w-0">
              <div className="text-sm text-[var(--text-primary)]">{item.action}</div>
              <div className="text-xs text-[var(--text-tertiary)]">{formatRelative(item.createdAt)}</div>
            </div>
          </div>
        );
      })}
    </Card>
  );
}
