import type { ActivityEvent, EntityBase, EntityType, ID, ISO } from "../types/domain";

const base = Date.UTC(2026, 4, 24, 9, 0, 0);

export function iso(days: number, hours = 0): ISO {
  return new Date(base + days * 86_400_000 + hours * 3_600_000).toISOString();
}

export function pick<T>(items: readonly T[], index: number): T {
  const item = items[index % items.length];
  if (item === undefined) {
    throw new Error("Cannot pick from an empty array");
  }
  return item;
}

export function id(prefix: string, index: number, width = 4): ID {
  return `${prefix}-${String(index).padStart(width, "0")}`;
}

export function hashText(text: string): number {
  return [...text].reduce((sum, char) => sum + char.charCodeAt(0), 0);
}

export function baseEntity(entityId: ID, creator = "PER-001", offset = -90): EntityBase {
  return {
    id: entityId,
    createdAt: iso(offset),
    updatedAt: iso(Math.min(offset + 30, -1)),
    createdBy: creator,
    activity: [],
  };
}

export function activity(index: number, entityId: ID, entityType: EntityType, action: string, detail: string): ActivityEvent {
  return {
    id: id("ACT", index, 5),
    actorId: pick(["PER-001", "PER-002", "PER-003", "PER-004"], index),
    entityId,
    entityType,
    action,
    detail,
    createdAt: iso(-index, index % 8),
  };
}

export function toRecord<T extends { id: ID }>(items: T[]): Record<ID, T> {
  return Object.fromEntries(items.map((item) => [item.id, item]));
}

export function daysUntil(value: ISO): number {
  return Math.ceil((new Date(value).getTime() - base) / 86_400_000);
}

export const controlNouns = [
  "Access reviews", "Privileged access", "Logging coverage", "Backup restore",
  "Change approval", "Endpoint hardening", "Encryption keys", "Vendor due diligence",
  "Incident escalation", "Data retention", "Security training", "Vulnerability remediation",
] as const;

export const sources = ["Okta", "AWS Config", "GitHub", "Datadog", "Jira", "Google Workspace", "Vanta agent"] as const;
