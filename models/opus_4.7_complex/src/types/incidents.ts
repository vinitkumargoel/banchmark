// file: src/types/incidents.ts
import type { BaseEntity, ID, ISO } from "./core";
import type { IncidentSeverity, IncidentState } from "./enums";

export interface IncidentTimelineEntry {
  id: ID;
  at: ISO;
  text: string;
  authorId: ID;
}

export interface IncidentStateStamp {
  state: IncidentState;
  at: ISO;
}

export interface Incident extends BaseEntity {
  code: string;
  title: string;
  description: string;
  severity: IncidentSeverity;
  state: IncidentState;
  ownerId: ID;
  detectedAt: ISO;
  mitigatedAt: ISO | null;
  resolvedAt: ISO | null;
  affectedSystems: string[];
  affectedControlIds: ID[];
  postmortem: string | null;
  timeline: IncidentTimelineEntry[];
  stateHistory: IncidentStateStamp[];
}
