import type {
  AuditState,
  EntityKind,
  FrameworkKey,
  ID,
  ISO,
  IncidentSeverity,
  IncidentState,
  PolicyState,
  TaskState,
  VendorTier,
} from "@/types/core";
import type { ActivityEvent, BaseEntity } from "@/types/shared";

export interface VendorQuestion {
  question: string;
  response: string;
  severity: "good" | "review" | "concern";
}

export interface VendorQuestionCategory {
  id: ID;
  title: string;
  completion: number;
  questions: VendorQuestion[];
}

export interface VendorContract {
  id: ID;
  title: string;
  startDate: ISO;
  endDate: ISO;
}

export interface Vendor extends BaseEntity {
  kind: "vendor";
  name: string;
  category: string;
  tier: VendorTier;
  status: "active" | "review" | "due";
  monthlySpend: number;
  ownerId: ID;
  contractStart: ISO;
  contractEnd: ISO;
  questionnaireCompletion: number;
  services: string[];
  dataProcessed: string;
  dataResidency: string;
  contacts: string[];
  questions: VendorQuestionCategory[];
  contracts: VendorContract[];
  linkedRiskIds: ID[];
}

export interface AuditFinding {
  id: ID;
  title: string;
  severity: "critical" | "high" | "medium" | "low";
  controlId: ID;
  response: string;
  remediationDue: ISO;
  status: "open" | "accepted" | "closed";
}

export interface AuditEvidenceRequest {
  id: ID;
  title: string;
  status: "requested" | "provided" | "accepted" | "rejected";
  ownerId: ID;
}

export interface AuditMilestone {
  id: ID;
  title: string;
  date: ISO;
}

export interface Audit extends BaseEntity {
  kind: "audit";
  name: string;
  framework: FrameworkKey;
  state: AuditState;
  leadAuditor: string;
  ownerId: ID;
  scopeStart: ISO;
  scopeEnd: ISO;
  nextMilestone: ISO;
  findings: AuditFinding[];
  evidenceRequests: AuditEvidenceRequest[];
  timeline: ActivityEvent[];
  milestones: AuditMilestone[];
}

export interface IncidentTimelineItem {
  id: ID;
  title: string;
  at: ISO;
}

export interface Incident extends BaseEntity {
  kind: "incident";
  title: string;
  severity: IncidentSeverity;
  state: IncidentState;
  ownerId: ID;
  detectedAt: ISO;
  mitigatedAt?: ISO;
  resolvedAt?: ISO;
  summary: string;
  affectedSystems: string[];
  postMortem: string;
  timeline: IncidentTimelineItem[];
}

export interface PolicyVersion {
  id: ID;
  version: string;
  state: PolicyState;
  effectiveDate: ISO;
  notes: string;
  content: string;
}

export interface PolicyApprover {
  id: ID;
  personId: ID;
  status: "approved" | "pending" | "rejected";
}

export interface Policy extends BaseEntity {
  kind: "policy";
  title: string;
  category: string;
  ownerId: ID;
  versions: PolicyVersion[];
  approvers: PolicyApprover[];
}

export interface TrainingAssignment {
  id: ID;
  personId: ID;
  status: "completed" | "in_progress" | "overdue";
  completedAt?: ISO;
}

export interface Training extends BaseEntity {
  kind: "training";
  title: string;
  ownerId: ID;
  completionRate: number;
  assignments: TrainingAssignment[];
}

export interface TaskEntityLink {
  kind: EntityKind;
  entityId: ID;
  label: string;
}

export interface Task extends BaseEntity {
  kind: "task";
  title: string;
  state: TaskState;
  assigneeId: ID;
  dueDate: ISO;
  priority: "low" | "medium" | "high" | "urgent";
  entity: TaskEntityLink;
}
