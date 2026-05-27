import type {
  AuditState,
  ControlStatus,
  EvidenceStatus,
  IncidentState,
  PolicyState,
  RiskStatus,
  TaskState
} from "./enums";

function assertNever(value: never): never {
  throw new Error(`Unhandled status: ${value as string}`);
}

export function controlStatusLabel(status: ControlStatus): string {
  switch (status) {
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
      return assertNever(status);
  }
}

export function evidenceStatusLabel(status: EvidenceStatus): string {
  switch (status) {
    case "current":
      return "Current";
    case "expiring_soon":
      return "Expiring soon";
    case "expired":
      return "Expired";
    case "missing":
      return "Missing";
    default:
      return assertNever(status);
  }
}

export function riskStatusLabel(status: RiskStatus): string {
  switch (status) {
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
      return assertNever(status);
  }
}

export function auditStateLabel(status: AuditState): string {
  switch (status) {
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
      return assertNever(status);
  }
}

export function incidentStateLabel(status: IncidentState): string {
  switch (status) {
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
      return assertNever(status);
  }
}

export function policyStateLabel(status: PolicyState): string {
  switch (status) {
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
      return assertNever(status);
  }
}

export function taskStateLabel(status: TaskState): string {
  switch (status) {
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
      return assertNever(status);
  }
}
