export type ID = string;
export type ISO = string;

export type FrameworkKey = "soc2" | "iso27001" | "hipaa" | "gdpr" | "pci_dss";
export type ControlStatus =
  | "not_started"
  | "in_progress"
  | "implemented"
  | "needs_review"
  | "failing";
export type EvidenceStatus = "current" | "expiring_soon" | "expired" | "missing";
export type RiskStatus =
  | "identified"
  | "assessed"
  | "mitigating"
  | "accepted"
  | "closed";
export type VendorTier = "critical" | "high" | "medium" | "low";
export type AuditState = "scoping" | "fieldwork" | "remediation" | "issued" | "closed";
export type IncidentSeverity = "sev1" | "sev2" | "sev3" | "sev4";
export type IncidentState =
  | "open"
  | "investigating"
  | "mitigated"
  | "resolved"
  | "closed";
export type PolicyState = "draft" | "in_review" | "approved" | "published" | "retired";
export type TaskState = "todo" | "in_progress" | "blocked" | "in_review" | "done";

export type ThemeMode = "light" | "dark" | "system";
export type DensityMode = "comfortable" | "compact";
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
