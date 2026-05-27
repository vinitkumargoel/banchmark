// file: src/types/views.ts
import type { EntityType, ID, ISO } from "./core";

/** Serialized list-page view (filters, sort, view mode) persisted as a tab. */
export interface SavedView {
  id: string;
  name: string;
  /** Page key, e.g. "controls" or "risks". */
  page: string;
  query: Record<string, string>;
  seeded?: boolean;
}

/** A recently-visited entity, surfaced in the command palette "Recent" group. */
export interface RecentEntity {
  type: EntityType;
  id: ID;
  label: string;
  title: string;
  at: ISO;
}
