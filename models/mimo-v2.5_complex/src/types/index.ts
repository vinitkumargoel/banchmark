export type ID = string;
export type ISO = string;

export type FrameworkKey = 'soc2' | 'iso27001' | 'hipaa' | 'gdpr' | 'pci_dss';
export type ControlStatus = 'not_started' | 'in_progress' | 'implemented' | 'needs_review' | 'failing';
export type EvidenceStatus = 'current' | 'expiring_soon' | 'expired' | 'missing';
export type RiskStatus = 'identified' | 'assessed' | 'mitigating' | 'accepted' | 'closed';
export type VendorTier = 'critical' | 'high' | 'medium' | 'low';
export type AuditState = 'scoping' | 'fieldwork' | 'remediation' | 'issued' | 'closed';
export type IncidentSeverity = 'sev1' | 'sev2' | 'sev3' | 'sev4';
export type IncidentState = 'open' | 'investigating' | 'mitigated' | 'resolved' | 'closed';
export type PolicyState = 'draft' | 'in_review' | 'approved' | 'published' | 'retired';
export type TaskState = 'todo' | 'in_progress' | 'blocked' | 'in_review' | 'done';

export type EvidenceType = 'screenshot' | 'config_export' | 'policy_doc' | 'log_sample' | 'attestation' | 'report' | 'ticket';
export type VendorCategory = 'cloud_infra' | 'observability' | 'auth' | 'design' | 'communication' | 'source_control' | 'payments' | 'marketing' | 'productivity' | 'hosting' | 'dev_tools';
export type RiskTreatment = 'mitigate' | 'accept' | 'transfer' | 'avoid';
export type Priority = 'critical' | 'high' | 'medium' | 'low';

export interface ActivityEvent {
  id: ID;
  entityType: string;
  entityId: ID;
  action: string;
  actorId: ID;
  timestamp: ISO;
  details?: string;
}

export interface Person {
  id: ID;
  name: string;
  email: string;
  role: string;
  department: string;
  avatarColor: string;
  isCurrentUser: boolean;
}

export interface Framework {
  id: ID;
  key: FrameworkKey;
  name: string;
  version: string;
  totalControls: number;
  implementedControls: number;
  inProgressControls: number;
  needsReviewControls: number;
  failingControls: number;
  notStartedControls: number;
  lastAssessmentDate: ISO;
  nextAuditDate: ISO;
  ownerId: ID;
  categories: FrameworkCategory[];
}

export interface FrameworkCategory {
  id: ID;
  key: string;
  name: string;
  controls: Control[];
}

export interface FrameworkRequirement {
  frameworkKey: FrameworkKey;
  categoryId: string;
  controlId: string;
  requirementId: string;
  requirementName: string;
}

export interface Control {
  id: ID;
  controlId: string;
  name: string;
  description: string;
  implementationGuidance: string;
  testProcedure: string;
  status: ControlStatus;
  ownerId: ID;
  evidenceCount: number;
  lastReviewed: ISO;
  nextReview: ISO;
  reviewCadence: string;
  frameworkRequirements: FrameworkRequirement[];
  activity: ActivityEvent[];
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
  lastCollected: ISO;
  nextDue: ISO;
  ownerId: ID;
  source: string;
  activity: ActivityEvent[];
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
}

export interface Risk {
  id: ID;
  title: string;
  description: string;
  ownerId: ID;
  likelihood: number;
  impact: number;
  inherentScore: number;
  residualScore: number;
  treatment: RiskTreatment;
  status: RiskStatus;
  nextReview: ISO;
  linkedControlIds: ID[];
  treatmentPlan: TreatmentAction[];
  activity: ActivityEvent[];
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
}

export interface TreatmentAction {
  id: ID;
  description: string;
  assigneeId: ID;
  dueDate: ISO;
  completed: boolean;
}

export interface Vendor {
  id: ID;
  name: string;
  category: VendorCategory;
  tier: VendorTier;
  monthlySpend: number;
  contractStart: ISO;
  contractEnd: ISO;
  questionnaireCompletion: number;
  ownerId: ID;
  contactEmail: string;
  services: string[];
  dataProcessed: string;
  dataResidency: string;
  activity: ActivityEvent[];
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
}

export interface Audit {
  id: ID;
  name: string;
  framework: FrameworkKey;
  state: AuditState;
  leadAuditor: string;
  ownerId: ID;
  scopeStart: ISO;
  scopeEnd: ISO;
  openFindings: number;
  evidenceRequestCompletion: number;
  nextMilestone: string;
  nextMilestoneDate: ISO;
  findings: AuditFinding[];
  evidenceRequests: EvidenceRequest[];
  activity: ActivityEvent[];
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
}

export interface AuditFinding {
  id: ID;
  severity: IncidentSeverity;
  controlId: ID;
  description: string;
  response: string;
  remediationDue: ISO;
  status: 'open' | 'remediated' | 'accepted';
}

export interface EvidenceRequest {
  id: ID;
  auditId: ID;
  controlId: ID;
  evidenceName: string;
  status: 'requested' | 'provided' | 'accepted' | 'rejected';
  requestedAt: ISO;
  providedAt?: ISO | undefined;
}

export interface Incident {
  id: ID;
  title: string;
  severity: IncidentSeverity;
  state: IncidentState;
  ownerId: ID;
  detectedAt: ISO;
  mitigatedAt?: ISO | undefined;
  resolvedAt?: ISO | undefined;
  closedAt?: ISO | undefined;
  timeToMitigate?: number | undefined;
  timeToResolve?: number | undefined;
  description: string;
  postMortem?: string | undefined;
  affectedEntityIds: ID[];
  activity: ActivityEvent[];
  timeline: IncidentTimelineEntry[];
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
}

export interface IncidentTimelineEntry {
  id: ID;
  timestamp: ISO;
  entry: string;
  actorId: ID;
}

export interface Policy {
  id: ID;
  name: string;
  category: string;
  state: PolicyState;
  ownerId: ID;
  versions: PolicyVersion[];
  approvers: PolicyApprover[];
  activity: ActivityEvent[];
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
}

export interface PolicyVersion {
  id: ID;
  version: string;
  content: string;
  createdAt: ISO;
  createdBy: ID;
  changeNotes: string;
}

export interface PolicyApprover {
  personId: ID;
  status: 'pending' | 'approved' | 'rejected';
  timestamp?: ISO | undefined;
}

export interface Training {
  id: ID;
  name: string;
  description: string;
  assignments: TrainingAssignment[];
  completionRate: number;
  activity: ActivityEvent[];
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
}

export interface TrainingAssignment {
  personId: ID;
  status: 'not_started' | 'in_progress' | 'completed';
  completedAt?: ISO | undefined;
}

export interface Task {
  id: ID;
  title: string;
  state: TaskState;
  assigneeId: ID;
  priority: Priority;
  entityType: string;
  entityId: ID;
  dueDate: ISO;
  activity: ActivityEvent[];
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
}
