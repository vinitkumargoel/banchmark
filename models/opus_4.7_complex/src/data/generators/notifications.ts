// file: src/data/generators/notifications.ts
import type { Notification } from "@/types/notifications";
import type { EntityRef } from "@/types/core";
import type { Person } from "@/types/people";
import { isoDaysAgo, pick, randInt, type Rng } from "../seed";

/** Seed notifications for the current user, mix of read/unread across dates. */
export function genNotifications(rng: Rng, refs: EntityRef[], people: Person[]): Notification[] {
  const templates: Array<Pick<Notification, "kind" | "title"> & { body: (l: string) => string }> = [
    { kind: "assignment", title: "Task assigned to you", body: (l) => `You were assigned a task on ${l}.` },
    { kind: "mention", title: "You were mentioned", body: (l) => `A teammate mentioned you in a comment on ${l}.` },
    { kind: "due", title: "Review due soon", body: (l) => `${l} is due for review within 7 days.` },
    { kind: "approval", title: "Approval requested", body: (l) => `Your approval is requested on ${l}.` },
    { kind: "status", title: "Status changed", body: (l) => `${l} changed status.` },
  ];
  return Array.from({ length: 11 }, (_, i) => {
    const t = templates[i % templates.length]!;
    const ref = pick(rng, refs);
    const actor = pick(rng, people);
    return {
      id: `ntf-${i + 1}`,
      kind: t.kind,
      title: t.title,
      body: t.body(ref.label),
      at: isoDaysAgo(i < 3 ? 0 : i < 6 ? 1 : randInt(rng, 2, 18), rng),
      read: i > 4,
      actorId: actor.id,
      entityType: ref.type,
      entityId: ref.id,
      entityLabel: ref.label,
    };
  });
}
