export type ID = string;
export type ISO = string;
export type FrameworkKey = "soc2" | "iso27001" | "hipaa" | "gdpr" | "pci_dss";
export type ControlStatus = "not_started" | "in_progress" | "implemented" | "needs_review" | "failing";
export type EvidenceStatus = "current" | "expiring_soon" | "expired" | "missing";
export type RiskStatus = "identified" | "assessed" | "mitigating" | "accepted" | "closed";
export type VendorTier = "critical" | "high" | "medium" | "low";
export type AuditState = "scoping" | "fieldwork" | "remediation" | "issued" | "closed";
export type IncidentSeverity = "sev1" | "sev2" | "sev3" | "sev4";
export type IncidentState = "open" | "investigating" | "mitigated" | "resolved" | "closed";
export type PolicyState = "draft" | "in_review" | "approved" | "published" | "retired";
export type TaskState = "todo" | "in_progress" | "blocked" | "in_review" | "done";
export type TaskPriority = "critical" | "high" | "medium" | "low";
export type EvidenceType = "screenshot" | "configuration_export" | "policy_doc" | "log_sample" | "attestation" | "report" | "ticket";
export type RiskSeverity = "critical" | "high" | "medium" | "low";
export type RiskTreatment = "mitigate" | "accept" | "transfer" | "avoid";
export type ActivityEventType =
  | "created" | "updated" | "status_changed" | "owner_assigned"
  | "comment_added" | "evidence_linked" | "evidence_removed"
  | "review_requested" | "approved" | "rejected" | "archived";

export interface Person {
  id: ID;
  name: string;
  email: string;
  role: string;
  department: string;
  avatarInitials: string;
  isCurrentUser?: boolean;
}

export interface ActivityEvent {
  id: ID;
  entityId: ID;
  entityType: string;
  type: ActivityEventType;
  actorId: ID;
  actorName: string;
  timestamp: ISO;
  description: string;
  metadata?: Record<string, string>;
}

export interface Comment {
  id: ID;
  entityId: ID;
  authorId: ID;
  authorName: string;
  content: string;
  createdAt: ISO;
  updatedAt?: ISO;
  mentions: ID[];
}

export interface Framework {
  id: ID;
  key: FrameworkKey;
  name: string;
  shortName: string;
  description: string;
  version: string;
  totalRequirements: number;
  createdAt: ISO;
  updatedAt: ISO;
}

export interface FrameworkRequirement {
  id: ID;
  frameworkKey: FrameworkKey;
  code: string;
  title: string;
  description: string;
  category: string;
}

export interface Control {
  id: ID;
  name: string;
  description: string;
  implementationGuidance: string;
  testProcedure: string;
  frameworks: FrameworkKey[];
  requirementIds: ID[];
  status: ControlStatus;
  ownerId: ID;
  lastReviewedAt: ISO | null;
  nextReviewAt: ISO | null;
  evidenceCount: number;
  activity: ActivityEvent[];
  comments: Comment[];
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
}

export interface Evidence {
  id: ID;
  name: string;
  type: EvidenceType;
  status: EvidenceStatus;
  controlIds: ID[];
  collectedAt: ISO;
  expiresAt: ISO | null;
  uploadedById: ID;
  description: string;
  fileSize?: number;
  fileName?: string;
  url?: string;
  activity: ActivityEvent[];
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
}

export interface Risk {
  id: ID;
  title: string;
  description: string;
  category: string;
  status: RiskStatus;
  severity: RiskSeverity;
  likelihood: 1 | 2 | 3 | 4 | 5;
  impact: 1 | 2 | 3 | 4 | 5;
  riskScore: number;
  ownerId: ID;
  treatment: RiskTreatment;
  treatmentPlan: string;
  linkedControlIds: ID[];
  dueDate: ISO | null;
  acceptedAt?: ISO;
  closedAt?: ISO;
  activity: ActivityEvent[];
  comments: Comment[];
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
}

export interface Vendor {
  id: ID;
  name: string;
  category: string;
  tier: VendorTier;
  website: string;
  description: string;
  primaryContactName: string;
  primaryContactEmail: string;
  contractStart: ISO;
  contractEnd: ISO;
  monthlySpend: number;
  questionnaireCompletionPct: number;
  lastReviewedAt: ISO | null;
  linkedRiskIds: ID[];
  activity: ActivityEvent[];
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
}

export interface AuditFinding {
  id: ID;
  auditId: ID;
  controlId: ID;
  title: string;
  description: string;
  severity: RiskSeverity;
  status: "open" | "remediated" | "accepted";
  dueDate: ISO;
}

export interface EvidenceRequest {
  id: ID;
  auditId: ID;
  title: string;
  description: string;
  requestedById: ID;
  assignedToId: ID;
  status: "requested" | "provided" | "accepted" | "rejected";
  dueDate: ISO;
  controlIds: ID[];
}

export interface Audit {
  id: ID;
  name: string;
  auditor: string;
  state: AuditState;
  frameworkKey: FrameworkKey;
  startDate: ISO;
  endDate: ISO;
  leadId: ID;
  findings: AuditFinding[];
  evidenceRequests: EvidenceRequest[];
  activity: ActivityEvent[];
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
}

export interface IncidentTimeline {
  id: ID;
  incidentId: ID;
  timestamp: ISO;
  actorId: ID;
  actorName: string;
  action: string;
  note: string;
}

export interface Incident {
  id: ID;
  title: string;
  description: string;
  severity: IncidentSeverity;
  state: IncidentState;
  affectedSystems: string[];
  incidentCommanderId: ID;
  assignedToIds: ID[];
  detectedAt: ISO;
  resolvedAt: ISO | null;
  timeline: IncidentTimeline[];
  linkedControlIds: ID[];
  activity: ActivityEvent[];
  comments: Comment[];
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
}

export interface PolicyVersion {
  version: string;
  content: string;
  publishedAt: ISO;
  publishedById: ID;
  changeNote: string;
}

export interface Policy {
  id: ID;
  title: string;
  category: string;
  state: PolicyState;
  ownerId: ID;
  approverIds: ID[];
  versions: PolicyVersion[];
  currentVersion: string;
  nextReviewAt: ISO;
  linkedControlIds: ID[];
  activity: ActivityEvent[];
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
}

export interface TrainingCompletion {
  personId: ID;
  completedAt: ISO;
  score?: number;
}

export interface Training {
  id: ID;
  title: string;
  description: string;
  category: string;
  durationMinutes: number;
  requiredForRoles: string[];
  completions: TrainingCompletion[];
  dueDate: ISO;
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
}

export interface Task {
  id: ID;
  title: string;
  description: string;
  state: TaskState;
  priority: TaskPriority;
  assigneeId: ID;
  createdById: ID;
  entityType: string;
  entityId: ID;
  dueDate: ISO | null;
  activity: ActivityEvent[];
  createdAt: ISO;
  updatedAt: ISO;
}

export type ControlStatusLabel = Record<ControlStatus, string>;
export type RiskStatusLabel = Record<RiskStatus, string>;

export const CONTROL_STATUS_LABELS: ControlStatusLabel = {
  not_started: "Not Started",
  in_progress: "In Progress",
  implemented: "Implemented",
  needs_review: "Needs Review",
  failing: "Failing",
};

export const RISK_STATUS_LABELS: RiskStatusLabel = {
  identified: "Identified",
  assessed: "Assessed",
  mitigating: "Mitigating",
  accepted: "Accepted",
  closed: "Closed",
};

export const FRAMEWORK_NAMES: Record<FrameworkKey, string> = {
  soc2: "SOC 2",
  iso27001: "ISO 27001",
  hipaa: "HIPAA",
  gdpr: "GDPR",
  pci_dss: "PCI DSS",
};
