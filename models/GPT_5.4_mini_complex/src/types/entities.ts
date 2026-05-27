import type {
  AuditState,
  ControlStatus,
  Density,
  EvidenceStatus,
  FrameworkKey,
  ID,
  IncidentSeverity,
  IncidentState,
  ISO,
  PolicyState,
  RiskStatus,
  TaskState,
  VendorTier,
} from "./common";

export interface ActivityEvent {
  id: ID;
  entityType: string;
  entityId: ID;
  actorId: ID;
  action: string;
  createdAt: ISO;
  detail?: string;
}

export interface Person {
  id: ID;
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
  activity: ActivityEvent[];
  name: string;
  role: string;
  department: string;
  email: string;
  initials: string;
  colorSeed: string;
  isCurrentUser?: boolean;
}

export interface FrameworkSection {
  id: ID;
  title: string;
  controlIds: ID[];
}

export interface Framework {
  id: ID;
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
  activity: ActivityEvent[];
  key: FrameworkKey;
  name: string;
  version: string;
  ownerId: ID;
  totalControls: number;
  lastAssessmentAt: ISO;
  nextAuditAt: ISO;
  sections: FrameworkSection[];
}

export interface ControlRequirement {
  frameworkKey: FrameworkKey;
  requirementId: string;
  sectionId: string;
}

export interface ControlComment {
  id: ID;
  authorId: ID;
  body: string;
  createdAt: ISO;
  mentions: ID[];
}

export interface ControlEvidenceLink {
  id: ID;
  evidenceId: ID;
  status: EvidenceStatus;
  lastCollectedAt: ISO;
  nextDueAt: ISO;
}

export interface Control {
  id: ID;
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
  activity: ActivityEvent[];
  name: string;
  description: string;
  guidance: string;
  testProcedure: string;
  status: ControlStatus;
  ownerId: ID;
  reviewCadence: string;
  lastReviewedAt: ISO;
  nextReviewAt: ISO;
  frameworkRequirements: ControlRequirement[];
  evidence: ControlEvidenceLink[];
  comments: ControlComment[];
}

export interface EvidenceItem {
  id: ID;
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
  activity: ActivityEvent[];
  name: string;
  type: string;
  status: EvidenceStatus;
  lastCollectedAt: ISO;
  nextDueAt: ISO;
  ownerId: ID;
  source: string;
  controlIds: ID[];
}

export interface RiskAction {
  id: ID;
  title: string;
  assigneeId: ID;
  dueAt: ISO;
  done: boolean;
}

export interface Risk {
  id: ID;
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
  activity: ActivityEvent[];
  title: string;
  ownerId: ID;
  frameworkKey: FrameworkKey;
  likelihood: 1 | 2 | 3 | 4 | 5;
  impact: 1 | 2 | 3 | 4 | 5;
  inherentScore: number;
  residualScore: number;
  treatment: "mitigate" | "accept" | "transfer" | "avoid";
  status: RiskStatus;
  nextReviewAt: ISO;
  linkedControls: ID[];
  actions: RiskAction[];
  summary: string;
}

export interface VendorQuestionnaireAnswer {
  id: ID;
  prompt: string;
  response: string;
  severity: "low" | "medium" | "high";
}

export interface Vendor {
  id: ID;
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
  activity: ActivityEvent[];
  name: string;
  category: string;
  tier: VendorTier;
  monthlySpend: number;
  contractStartAt: ISO;
  contractEndAt: ISO;
  ownerId: ID;
  questionnaireCompletion: number;
  status: "active" | "review" | "watch" | "offboarded";
  services: string[];
  dataProcessed: string[];
  dataResidency: string;
  questionnaire: VendorQuestionnaireAnswer[];
  risks: ID[];
}

export interface AuditFinding {
  id: ID;
  title: string;
  severity: "low" | "medium" | "high" | "critical";
  controlId: ID;
  response: string;
  remediationDueAt: ISO;
  status: "open" | "responded" | "remediated" | "closed";
}

export interface AuditEvidenceRequest {
  id: ID;
  title: string;
  status: "requested" | "provided" | "accepted" | "rejected";
  controlId: ID;
  ownerId: ID;
}

export interface Audit {
  id: ID;
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
  activity: ActivityEvent[];
  name: string;
  frameworkKey: FrameworkKey;
  state: AuditState;
  leadAuditor: string;
  ownerId: ID;
  scopeWindow: string;
  openFindingsCount: number;
  evidenceCompletion: number;
  nextMilestoneAt: ISO;
  findings: AuditFinding[];
  evidenceRequests: AuditEvidenceRequest[];
  timeline: ActivityEvent[];
}

export interface IncidentTimelineEntry {
  id: ID;
  title: string;
  createdAt: ISO;
  actorId: ID;
}

export interface Incident {
  id: ID;
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
  activity: ActivityEvent[];
  title: string;
  severity: IncidentSeverity;
  state: IncidentState;
  ownerId: ID;
  detectedAt: ISO;
  mitigatedAt?: ISO;
  resolvedAt?: ISO;
  closedAt?: ISO;
  affected: string[];
  postMortem: string;
  timeline: IncidentTimelineEntry[];
}

export interface PolicyVersion {
  id: ID;
  label: string;
  note: string;
  body: string;
  createdAt: ISO;
}

export interface PolicyApprover {
  id: ID;
  personId: ID;
  status: "pending" | "approved" | "rejected";
}

export interface Policy {
  id: ID;
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
  activity: ActivityEvent[];
  title: string;
  category: string;
  ownerId: ID;
  state: PolicyState;
  versions: PolicyVersion[];
  approvers: PolicyApprover[];
}

export interface TrainingAssignment {
  id: ID;
  personId: ID;
  completedAt?: ISO;
}

export interface Training {
  id: ID;
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
  activity: ActivityEvent[];
  title: string;
  audience: string;
  completionRate: number;
  ownerId: ID;
  assignments: TrainingAssignment[];
}

export interface Task {
  id: ID;
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
  activity: ActivityEvent[];
  title: string;
  entityType: "control" | "risk" | "vendor" | "audit" | "evidence" | "policy" | "incident" | "training";
  entityId: ID;
  assigneeId: ID;
  dueAt: ISO;
  priority: "low" | "medium" | "high" | "urgent";
  status: TaskState;
}

export interface SavedView {
  id: ID;
  label: string;
  page: string;
  query: Record<string, string>;
}

export interface NotificationItem {
  id: ID;
  title: string;
  body: string;
  createdAt: ISO;
  read: boolean;
}

export interface UiStateSnapshot {
  theme: "light" | "dark" | "system";
  density: Density;
  sidebarCollapsed: boolean;
}

export type EntityCollections = {
  controls: Record<ID, Control>;
  evidence: Record<ID, EvidenceItem>;
  risks: Record<ID, Risk>;
  vendors: Record<ID, Vendor>;
  audits: Record<ID, Audit>;
  incidents: Record<ID, Incident>;
  policies: Record<ID, Policy>;
  trainings: Record<ID, Training>;
  tasks: Record<ID, Task>;
  people: Record<ID, Person>;
  frameworks: Record<FrameworkKey, Framework>;
  activity: ActivityEvent[];
};

export function assertNever(value: never): never {
  throw new Error(`Unexpected value: ${String(value)}`);
}
