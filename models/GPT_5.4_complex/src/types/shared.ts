import type { EntityKind, ID, ISO } from "@/types/core";

export interface ActivityEvent {
  id: ID;
  entityId: ID;
  entityKind: EntityKind;
  actorId: ID;
  action: string;
  createdAt: ISO;
  metadata?: Record<string, string>;
}

export interface MentionToken {
  id: ID;
  label: string;
}

export interface CommentThread {
  id: ID;
  authorId: ID;
  body: string;
  mentions: MentionToken[];
  replies: CommentThread[];
  createdAt: ISO;
}

export interface BaseEntity {
  id: ID;
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
  activity: ActivityEvent[];
}
