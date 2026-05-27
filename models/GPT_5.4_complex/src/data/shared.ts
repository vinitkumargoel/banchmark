import { daysAgo, daysFromNow, nowIso } from "@/lib/date";
import type {
  ActivityEvent,
  BaseEntity,
  CommentThread,
  EntityKind,
  ID,
  MentionToken,
} from "@/types/domain";

export function makeId(prefix: string, index: number) {
  return `${prefix}-${String(index).padStart(4, "0")}`;
}

export function buildActivity(
  entityId: ID,
  entityKind: EntityKind,
  actorId: ID,
  action: string,
  offsetDays: number,
  index: number,
  metadata?: Record<string, string>,
): ActivityEvent {
  return {
    id: makeId("act", index),
    entityId,
    entityKind,
    actorId,
    action,
    createdAt: offsetDays >= 0 ? daysFromNow(offsetDays) : daysAgo(Math.abs(offsetDays)),
    ...(metadata ? { metadata } : {}),
  };
}

export function buildBase<T extends BaseEntity & { id: ID }>(
  entity: Omit<T, "createdAt" | "updatedAt" | "createdBy" | "activity">,
  createdBy: ID,
  activity: ActivityEvent[],
  createdOffset = -120,
): T {
  return {
    ...entity,
    createdAt: createdOffset >= 0 ? daysFromNow(createdOffset) : daysAgo(Math.abs(createdOffset)),
    updatedAt: nowIso(),
    createdBy,
    activity,
  } as T;
}

export function buildComment(
  id: ID,
  authorId: ID,
  body: string,
  days: number,
  mentions: MentionToken[] = [],
  replies: CommentThread[] = [],
): CommentThread {
  return {
    id,
    authorId,
    body,
    mentions,
    replies,
    createdAt: daysAgo(days),
  };
}
