// file: src/types/audits-incidents.ts
import type { ID, ISO, FrameworkKey, AuditState, IncidentSeverity, IncidentState } from "./enums";
import type { ActivityEvent, Comment } from "./entities";

// ===== Audits =====

export interface AuditFinding {
  id: ID;
  severity: IncidentSeverity;
  title: string;
  description: string;
  controlId: ID | null;
  response: string;
  remediationDueDate: ISO;
  status: "open" | "in_progress" | "resolved" | "accepted";
}

export interface EvidenceRequest {
  id: ID;
  controlId: ID;
  description: string;
  status: "requested" | "provided" | "accepted" | "rejected";
  dueDate: ISO;
  providedAt?: ISO;
}

export interface Audit {
  id: ID;
  name: string;
  frameworkKey: FrameworkKey;
  state: AuditState;
  leadAuditor: string;
  internalOwnerId: ID;
  scopeWindow: { start: ISO; end: ISO };
  findings: AuditFinding[];
  evidenceRequests: EvidenceRequest[];
  milestones: { label: string; date: ISO; completed: boolean }[];
  activity: ActivityEvent[];
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
}

// ===== Incidents =====

export interface IncidentTimelineEvent {
  id: ID;
  timestamp: ISO;
  actorId: ID;
  action: string;
  description: string;
}

export interface Incident {
  id: ID;
  title: string;
  description: string;
  severity: IncidentSeverity;
  state: IncidentState;
  ownerId: ID;
  detectedAt: ISO;
  timeToMitigate: number | null;
  timeToResolve: number | null;
  timeline: IncidentTimelineEvent[];
  affectedSystems: string[];
  postMortem: string;
  activity: ActivityEvent[];
  comments: Comment[];
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
}
