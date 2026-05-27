// file: src/types/core.ts
export type ID = string;
export type ISO = string; // ISO 8601 timestamp

/** Exhaustiveness guard — call in the default branch of a status switch. */
export function assertNever(value: never): never {
  throw new Error(`Unhandled discriminant: ${String(value)}`);
}

export type EntityType =
  | "control"
  | "evidence"
  | "risk"
  | "vendor"
  | "audit"
  | "incident"
  | "policy"
  | "training"
  | "task"
  | "framework"
  | "person";

export type Priority = "low" | "medium" | "high" | "urgent";

export type ActivityKind =
  | "created"
  | "updated"
  | "status_changed"
  | "assigned"
  | "commented"
  | "evidence_added"
  | "evidence_collected"
  | "approved"
  | "reviewed"
  | "linked"
  | "resolved"
  | "archived"
  | "mention";

export interface ActivityEvent {
  id: ID;
  kind: ActivityKind;
  actorId: ID;
  at: ISO;
  /** Human-readable sentence, e.g. "marked CTL-04219 as implemented". */
  summary: string;
  entityType: EntityType;
  entityId: ID;
  entityLabel: string;
}

export interface Comment {
  id: ID;
  authorId: ID;
  /** Body with inline mention tokens `@[Display Name](personId)`. */
  body: string;
  mentions: ID[];
  createdAt: ISO;
}

export interface BaseEntity {
  id: ID;
  createdAt: ISO;
  updatedAt: ISO;
  /** Person id of the creator. */
  createdBy: ID;
  activity: ActivityEvent[];
}

/** A lightweight reference used by the command palette + cross-links. */
export interface EntityRef {
  type: EntityType;
  id: ID;
  /** Display code, e.g. CTL-04219. */
  label: string;
  title: string;
}
