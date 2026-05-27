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
export type EntityType =
  | "control" | "evidence" | "risk" | "vendor" | "audit" | "incident"
  | "policy" | "training" | "task" | "person" | "framework";

export type ActivityEvent = {
  id: ID;
  actorId: ID;
  entityId: ID;
  entityType: EntityType;
  action: string;
  detail: string;
  createdAt: ISO;
};

export type EntityBase = {
  id: ID;
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
  activity: ActivityEvent[];
};

export type Person = EntityBase & {
  name: string;
  role: string;
  department: string;
  email: string;
  isCurrentUser?: boolean;
};

export type FrameworkSection = { id: ID; name: string; description: string };
export type Framework = EntityBase & {
  key: FrameworkKey;
  name: string;
  version: string;
  ownerId: ID;
  lastAssessment: ISO;
  nextAudit: ISO;
  sections: FrameworkSection[];
};

export type ControlMapping = { frameworkKey: FrameworkKey; sectionId: ID; requirementId: string };
export type Control = EntityBase & {
  entityType: "control";
  status: ControlStatus;
  name: string;
  description: string;
  ownerId: ID;
  frameworkMappings: ControlMapping[];
  evidenceIds: ID[];
  guidance: string;
  testProcedure: string;
  cadence: string;
  lastReviewed: ISO;
  nextReview: ISO;
  comments: Comment[];
};

export type Evidence = EntityBase & {
  entityType: "evidence";
  status: EvidenceStatus;
  name: string;
  type: string;
  controlIds: ID[];
  ownerId: ID;
  source: string;
  lastCollected: ISO;
  nextDue: ISO;
};

export type Risk = EntityBase & {
  entityType: "risk";
  status: RiskStatus;
  title: string;
  ownerId: ID;
  frameworkKey: FrameworkKey;
  likelihood: number;
  impact: number;
  residualScore: number;
  treatment: "mitigate" | "accept" | "transfer" | "avoid";
  treatmentPlan: string;
  linkedControlIds: ID[];
  actions: MitigatingAction[];
  nextReview: ISO;
  comments: Comment[];
};

export type MitigatingAction = { id: ID; title: string; assigneeId: ID; dueDate: ISO; done: boolean };
export type Comment = { id: ID; authorId: ID; body: string; mentions: ID[]; createdAt: ISO; replies: Comment[] };
export type Contract = { id: ID; start: ISO; end: ISO; value: number; status: string };
export type QuestionnaireCategory = { id: ID; name: string; completion: number; severity: "low" | "medium" | "high"; responses: string[] };

export type Vendor = EntityBase & {
  name: string;
  category: string;
  tier: VendorTier;
  ownerId: ID;
  monthlySpend: number;
  renewalDate: ISO;
  questionnaireCompletion: number;
  contact: string;
  services: string;
  dataProcessed: string;
  residency: string;
  contracts: Contract[];
  questionnaire: QuestionnaireCategory[];
};

export type Finding = { id: ID; severity: "low" | "medium" | "high" | "critical"; controlId: ID; response: string; dueDate: ISO; status: string };
export type EvidenceRequest = { id: ID; title: string; status: "requested" | "provided" | "accepted" | "rejected"; evidenceId: ID };
export type Milestone = { id: ID; title: string; date: ISO; ownerId: ID };
export type Audit = EntityBase & {
  name: string;
  frameworkKey: FrameworkKey;
  state: AuditState;
  externalAuditor: string;
  ownerId: ID;
  scopeStart: ISO;
  scopeEnd: ISO;
  findings: Finding[];
  evidenceRequests: EvidenceRequest[];
  milestones: Milestone[];
};

export type Incident = EntityBase & {
  title: string;
  severity: IncidentSeverity;
  state: IncidentState;
  ownerId: ID;
  detectedAt: ISO;
  mitigatedAt?: ISO;
  resolvedAt?: ISO;
  timeline: ActivityEvent[];
  affected: string[];
  postMortem: string;
};

export type PolicyVersion = { id: ID; version: string; createdAt: ISO; notes: string; content: string };
export type Policy = EntityBase & {
  title: string;
  category: string;
  state: PolicyState;
  ownerId: ID;
  approvers: { personId: ID; approved: boolean }[];
  versions: PolicyVersion[];
};

export type Training = EntityBase & {
  title: string;
  category: string;
  ownerId: ID;
  assignments: { personId: ID; status: "assigned" | "complete" | "overdue"; completedAt?: ISO }[];
};

export type TaskPriority = "low" | "medium" | "high" | "urgent";
export type Task = EntityBase & {
  title: string;
  state: TaskState;
  priority: TaskPriority;
  assigneeId: ID;
  entityType: EntityType;
  entityId: ID;
  dueDate: ISO;
};

export type Notification = {
  id: ID;
  title: string;
  body: string;
  createdAt: ISO;
  read: boolean;
  entityType: EntityType;
  entityId: ID;
};

export type SavedView = { id: ID; page: string; name: string; query: string };
