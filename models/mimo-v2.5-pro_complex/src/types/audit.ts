import type { ID, ISO, FrameworkKey, AuditState, IncidentSeverity } from "./enums";
import type { ActivityEvent } from "./activity";

export interface AuditFinding {
  id: ID;
  severity: IncidentSeverity;
  controlId: ID;
  description: string;
  response: string;
  remediationDue: ISO;
  status: "open" | "in_progress" | "remediated" | "accepted";
}

export interface AuditEvidenceRequest {
  id: ID;
  controlId: ID;
  description: string;
  status: "requested" | "provided" | "accepted" | "rejected";
  requestedAt: ISO;
  providedAt?: ISO;
  resolvedAt?: ISO;
}

export interface Audit {
  id: ID;
  name: string;
  frameworkKey: FrameworkKey;
  state: AuditState;
  leadAuditor: string;
  ownerId: ID;
  scopeStart: ISO;
  scopeEnd: ISO;
  findings: AuditFinding[];
  evidenceRequests: AuditEvidenceRequest[];
  createdAt: ISO;
  updatedAt: ISO;
  activity: ActivityEvent[];
}
