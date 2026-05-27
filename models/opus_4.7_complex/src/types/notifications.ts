// file: src/types/notifications.ts
import type { EntityType, ID, ISO } from "./core";

export type NotificationKind = "assignment" | "mention" | "due" | "approval" | "status";

export interface Notification {
  id: ID;
  kind: NotificationKind;
  title: string;
  body: string;
  at: ISO;
  read: boolean;
  actorId?: ID;
  entityType?: EntityType;
  entityId?: ID;
  entityLabel?: string;
}
