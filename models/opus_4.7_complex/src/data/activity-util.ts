// file: src/data/activity-util.ts
import type { ActivityEvent, ActivityKind, EntityType, ID, ISO } from "@/types/core";

let actN = 0;
let cmtN = 0;

/** Stable-per-build ids (deterministic because generation order is fixed). */
export function activityEvent(
  kind: ActivityKind,
  actorId: ID,
  at: ISO,
  summary: string,
  entityType: EntityType,
  entityId: ID,
  entityLabel: string,
): ActivityEvent {
  return { id: `act-${++actN}`, kind, actorId, at, summary, entityType, entityId, entityLabel };
}

export function commentId(): string {
  return `cmt-${++cmtN}`;
}
