import type {
  AuditState,
  ControlStatus,
  EvidenceStatus,
  FrameworkKey,
  ID,
  ISO,
  IncidentSeverity,
  IncidentState,
  RiskStatus,
  VendorTier
} from "./enums";

export type EntityKind =
  | "control"
  | "evidence"
  | "risk"
  | "vendor"
  | "audit"
  | "incident"
  | "policy"
  | "training"
  | "task"
  | "person"
  | "framework";

export interface ActivityEvent {
  id: ID;
  entityType: EntityKind;
  entityId: ID;
  actorId: ID;
  action: string;
  at: ISO;
  meta?: Record<string, string>;
}

export interface BaseEntity {
  id: ID;
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
  activity: ActivityEvent[];
}

export interface Person extends BaseEntity {
  name: string;
  role: string;
  department: string;
  email: string;
  isCurrentUser?: boolean;
}

export interface FrameworkSection {
  id: ID;
  title: string;
  requirementCodes: string[];
}

export interface Framework extends BaseEntity {
  key: FrameworkKey;
  name: string;
  version: string;
  ownerId: ID;
  lastAssessmentDate: ISO;
  nextAuditDate: ISO;
  sections: FrameworkSection[];
}

export interface Control extends BaseEntity {
  code: string;
  name: string;
  description: string;
  implementationGuidance: string;
  testProcedure: string;
  status: ControlStatus;
  ownerId: ID;
  reviewCadenceDays: number;
  lastReviewedAt: ISO;
  nextReviewAt: ISO;
  frameworkRequirements: Array<{ framework: FrameworkKey; requirement: string }>;
  evidenceIds: ID[];
  comments: CommentThread[];
}

export interface MentionToken {
  personId: ID;
  label: string;
}

export interface CommentThread {
  id: ID;
  authorId: ID;
  createdAt: ISO;
  body: string;
  mentions: MentionToken[];
  replies: CommentThread[];
}

export interface Evidence extends BaseEntity {
  name: string;
  type: "screenshot" | "config_export" | "policy_doc" | "log_sample" | "attestation" | "report" | "ticket";
  status: EvidenceStatus;
  ownerId: ID;
  controlIds: ID[];
  source: string;
  lastCollectedAt: ISO;
  nextDueAt: ISO;
}

export interface RiskAction {
  id: ID;
  title: string;
  assigneeId: ID;
  dueAt: ISO;
  done: boolean;
}

export interface Risk extends BaseEntity {
  code: string;
  title: string;
  description: string;
  ownerId: ID;
  linkedControlIds: ID[];
  framework: FrameworkKey;
  likelihood: 1 | 2 | 3 | 4 | 5;
  impact: 1 | 2 | 3 | 4 | 5;
  inherentScore: number;
  residualScore: number;
  treatment: "mitigate" | "accept" | "transfer" | "avoid";
  treatmentPlan: string;
  mitigatingActions: RiskAction[];
  status: RiskStatus;
  nextReviewAt: ISO;
  comments: CommentThread[];
}

export interface Vendor extends BaseEntity {
  name: string;
  category: string;
  tier: VendorTier;
  monthlySpend: number;
  ownerId: ID;
  contractStartAt: ISO;
  contractEndAt: ISO;
  questionnaireCompletion: number;
  services: string[];
  dataProcessed: string[];
  dataResidency: string;
}

export interface AuditFinding {
  id: ID;
  title: string;
  severity: "critical" | "high" | "medium" | "low";
  controlId: ID;
  response: string;
  remediationDueAt: ISO;
  status: "open" | "in_progress" | "closed";
}

export interface EvidenceRequest {
  id: ID;
  title: string;
  status: "requested" | "provided" | "accepted" | "rejected";
  controlId: ID;
}

export interface Audit extends BaseEntity {
  name: string;
  framework: FrameworkKey;
  state: AuditState;
  leadAuditor: string;
  ownerId: ID;
  scopeStartAt: ISO;
  scopeEndAt: ISO;
  findings: AuditFinding[];
  evidenceRequests: EvidenceRequest[];
  milestones: Array<{ id: ID; title: string; at: ISO }>;
}

export interface IncidentTimelineEvent {
  id: ID;
  at: ISO;
  state: IncidentState;
  note: string;
}

export interface Incident extends BaseEntity {
  code: string;
  title: string;
  severity: IncidentSeverity;
  state: IncidentState;
  ownerId: ID;
  detectedAt: ISO;
  mitigatedAt?: ISO;
  resolvedAt?: ISO;
  closedAt?: ISO;
  affectedSystems: string[];
  postMortem: string;
  timeline: IncidentTimelineEvent[];
}
