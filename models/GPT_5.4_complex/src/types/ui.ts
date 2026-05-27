import type { EntityKind, ID, ISO } from "@/types/core";

export interface NotificationItem {
  id: ID;
  title: string;
  body: string;
  createdAt: ISO;
  read: boolean;
}

export interface SavedView {
  id: ID;
  page: string;
  label: string;
  query: Record<string, string>;
}

export interface RecentEntity {
  id: ID;
  kind: EntityKind;
  label: string;
  href: string;
  visitedAt: ISO;
}
