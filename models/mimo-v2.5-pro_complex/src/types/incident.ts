import type { ID, ISO, IncidentSeverity, IncidentState } from "./enums";
import type { ActivityEvent } from "./activity";

export interface Incident {
  id: ID;
  title: string;
  description: string;
  severity: IncidentSeverity;
  state: IncidentState;
  ownerId: ID;
  detectedAt: ISO;
  mitigatedAt: ISO | null;
  resolvedAt: ISO | null;
  closedAt: ISO | null;
  affectedSystems: string[];
  postMortem: string | null;
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
  activity: ActivityEvent[];
}
