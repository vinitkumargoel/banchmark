// file: src/types/enums.ts

export type ID = string;
export type ISO = string;

export type FrameworkKey = "soc2" | "iso27001" | "hipaa" | "gdpr" | "pci_dss";

export type ControlStatus =
  | "not_started"
  | "in_progress"
  | "implemented"
  | "needs_review"
  | "failing";

export type EvidenceStatus =
  | "current"
  | "expiring_soon"
  | "expired"
  | "missing";

export type EvidenceType =
  | "screenshot"
  | "configuration_export"
  | "policy_doc"
  | "log_sample"
  | "attestation"
  | "report"
  | "ticket";

export type RiskStatus =
  | "identified"
  | "assessed"
  | "mitigating"
  | "accepted"
  | "closed";

export type RiskTreatment = "mitigate" | "accept" | "transfer" | "avoid";

export type VendorTier = "critical" | "high" | "medium" | "low";

export type VendorCategory =
  | "Cloud infrastructure"
  | "Observability"
  | "Auth"
  | "Design"
  | "Communication"
  | "Source control"
  | "Payments"
  | "Marketing"
  | "Productivity"
  | "Hosting"
  | "Dev tools";

export type AuditState =
  | "scoping"
  | "fieldwork"
  | "remediation"
  | "issued"
  | "closed";

export type IncidentSeverity = "sev1" | "sev2" | "sev3" | "sev4";

export type IncidentState =
  | "open"
  | "investigating"
  | "mitigated"
  | "resolved"
  | "closed";

export type PolicyState =
  | "draft"
  | "in_review"
  | "approved"
  | "published"
  | "retired";

export type TaskPriority = "low" | "medium" | "high" | "critical";

export type TaskState =
  | "todo"
  | "in_progress"
  | "blocked"
  | "in_review"
  | "done";

export type EntityType =
  | "control"
  | "risk"
  | "vendor"
  | "audit"
  | "incident"
  | "policy"
  | "evidence"
  | "training"
  | "task";
