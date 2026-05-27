import type {
  AuditState,
  ControlStatus,
  EvidenceStatus,
  IncidentState,
  PolicyState,
  RiskStatus,
  TaskState,
  VendorTier,
} from "@/types/domain";

export function assertNever(value: never): never {
  throw new Error(`Unexpected value: ${String(value)}`);
}

export function controlStatusLabel(value: ControlStatus) {
  switch (value) {
    case "not_started":
      return "Not started";
    case "in_progress":
      return "In progress";
    case "implemented":
      return "Implemented";
    case "needs_review":
      return "Needs review";
    case "failing":
      return "Failing";
    default:
      return assertNever(value);
  }
}

export function evidenceStatusLabel(value: EvidenceStatus) {
  switch (value) {
    case "current":
      return "Current";
    case "expiring_soon":
      return "Expiring soon";
    case "expired":
      return "Expired";
    case "missing":
      return "Missing";
    default:
      return assertNever(value);
  }
}

export function riskStatusLabel(value: RiskStatus) {
  switch (value) {
    case "identified":
      return "Identified";
    case "assessed":
      return "Assessed";
    case "mitigating":
      return "Mitigating";
    case "accepted":
      return "Accepted";
    case "closed":
      return "Closed";
    default:
      return assertNever(value);
  }
}

export function vendorTierLabel(value: VendorTier) {
  switch (value) {
    case "critical":
      return "Critical";
    case "high":
      return "High";
    case "medium":
      return "Medium";
    case "low":
      return "Low";
    default:
      return assertNever(value);
  }
}

export function auditStateLabel(value: AuditState) {
  switch (value) {
    case "scoping":
      return "Scoping";
    case "fieldwork":
      return "Fieldwork";
    case "remediation":
      return "Remediation";
    case "issued":
      return "Issued";
    case "closed":
      return "Closed";
    default:
      return assertNever(value);
  }
}

export function incidentStateLabel(value: IncidentState) {
  switch (value) {
    case "open":
      return "Open";
    case "investigating":
      return "Investigating";
    case "mitigated":
      return "Mitigated";
    case "resolved":
      return "Resolved";
    case "closed":
      return "Closed";
    default:
      return assertNever(value);
  }
}

export function policyStateLabel(value: PolicyState) {
  switch (value) {
    case "draft":
      return "Draft";
    case "in_review":
      return "In review";
    case "approved":
      return "Approved";
    case "published":
      return "Published";
    case "retired":
      return "Retired";
    default:
      return assertNever(value);
  }
}

export function taskStateLabel(value: TaskState) {
  switch (value) {
    case "todo":
      return "To do";
    case "in_progress":
      return "In progress";
    case "blocked":
      return "Blocked";
    case "in_review":
      return "In review";
    case "done":
      return "Done";
    default:
      return assertNever(value);
  }
}
