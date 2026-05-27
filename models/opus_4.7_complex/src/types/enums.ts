// file: src/types/enums.ts
// Domain status unions — exactly per the PRD domain model. Each entity with a
// status field uses one of these literal unions; see src/lib/status.ts for the
// exhaustive switch → label/tone helpers (with an assertNever catch).

export type FrameworkKey = "soc2" | "iso27001" | "hipaa" | "gdpr" | "pci_dss";

export type ControlStatus =
  | "not_started"
  | "in_progress"
  | "implemented"
  | "needs_review"
  | "failing";

export type EvidenceStatus = "current" | "expiring_soon" | "expired" | "missing";

export type EvidenceType =
  | "screenshot"
  | "configuration"
  | "policy_doc"
  | "log_sample"
  | "attestation"
  | "report"
  | "ticket";

export type RiskStatus = "identified" | "assessed" | "mitigating" | "accepted" | "closed";
export type RiskTreatment = "mitigate" | "accept" | "transfer" | "avoid";

export type VendorTier = "critical" | "high" | "medium" | "low";
export type VendorStatus = "active" | "in_review" | "offboarding" | "archived";

export type AuditState = "scoping" | "fieldwork" | "remediation" | "issued" | "closed";
export type EvidenceRequestStatus = "requested" | "provided" | "accepted" | "rejected";
export type FindingSeverity = "critical" | "high" | "medium" | "low";
export type FindingStatus = "open" | "in_remediation" | "resolved" | "accepted";

export type IncidentSeverity = "sev1" | "sev2" | "sev3" | "sev4";
export type IncidentState = "open" | "investigating" | "mitigated" | "resolved" | "closed";

export type PolicyState = "draft" | "in_review" | "approved" | "published" | "retired";
export type ApprovalStatus = "approved" | "pending" | "rejected";

export type TaskState = "todo" | "in_progress" | "blocked" | "in_review" | "done";

export type TrainingStatus = "not_started" | "in_progress" | "completed";

/** Canonical orderings used by steppers, kanban columns and sorts. */
export const CONTROL_STATUS_ORDER: ControlStatus[] = [
  "not_started",
  "in_progress",
  "implemented",
  "needs_review",
  "failing",
];
export const TASK_STATE_ORDER: TaskState[] = ["todo", "in_progress", "blocked", "in_review", "done"];
export const AUDIT_STATE_ORDER: AuditState[] = ["scoping", "fieldwork", "remediation", "issued", "closed"];
export const INCIDENT_STATE_ORDER: IncidentState[] = [
  "open",
  "investigating",
  "mitigated",
  "resolved",
  "closed",
];
export const EVIDENCE_REQUEST_ORDER: EvidenceRequestStatus[] = [
  "requested",
  "provided",
  "accepted",
  "rejected",
];
