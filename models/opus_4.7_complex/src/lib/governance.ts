// file: src/lib/governance.ts
import { assertNever } from "@/types/core";
import type {
  ApprovalStatus,
  AuditState,
  EvidenceRequestStatus,
  FindingSeverity,
  IncidentSeverity,
  IncidentState,
  PolicyState,
  VendorTier,
} from "@/types/enums";
import type { StatusMeta } from "./status";

export function auditStateMeta(s: AuditState): StatusMeta {
  switch (s) {
    case "scoping": return { label: "Scoping", badge: "neutral", dot: "muted" };
    case "fieldwork": return { label: "Fieldwork", badge: "info", dot: "info" };
    case "remediation": return { label: "Remediation", badge: "warning", dot: "warning" };
    case "issued": return { label: "Issued", badge: "success", dot: "success" };
    case "closed": return { label: "Closed", badge: "neutral", dot: "neutral" };
    default: return assertNever(s);
  }
}

export function incidentStateMeta(s: IncidentState): StatusMeta {
  switch (s) {
    case "open": return { label: "Open", badge: "danger", dot: "danger" };
    case "investigating": return { label: "Investigating", badge: "warning", dot: "warning" };
    case "mitigated": return { label: "Mitigated", badge: "info", dot: "info" };
    case "resolved": return { label: "Resolved", badge: "success", dot: "success" };
    case "closed": return { label: "Closed", badge: "neutral", dot: "neutral" };
    default: return assertNever(s);
  }
}

export function incidentSeverityMeta(s: IncidentSeverity): StatusMeta {
  switch (s) {
    case "sev1": return { label: "SEV1", badge: "danger", dot: "danger" };
    case "sev2": return { label: "SEV2", badge: "warning", dot: "warning" };
    case "sev3": return { label: "SEV3", badge: "info", dot: "info" };
    case "sev4": return { label: "SEV4", badge: "neutral", dot: "muted" };
    default: return assertNever(s);
  }
}

export function policyStateMeta(s: PolicyState): StatusMeta {
  switch (s) {
    case "draft": return { label: "Draft", badge: "neutral", dot: "muted" };
    case "in_review": return { label: "In review", badge: "warning", dot: "warning" };
    case "approved": return { label: "Approved", badge: "info", dot: "info" };
    case "published": return { label: "Published", badge: "success", dot: "success" };
    case "retired": return { label: "Retired", badge: "neutral", dot: "neutral" };
    default: return assertNever(s);
  }
}

export function vendorTierMeta(t: VendorTier): StatusMeta {
  switch (t) {
    case "critical": return { label: "Critical", badge: "danger", dot: "danger" };
    case "high": return { label: "High", badge: "warning", dot: "warning" };
    case "medium": return { label: "Medium", badge: "info", dot: "info" };
    case "low": return { label: "Low", badge: "neutral", dot: "muted" };
    default: return assertNever(t);
  }
}

export function findingSeverityMeta(s: FindingSeverity): StatusMeta {
  switch (s) {
    case "critical": return { label: "Critical", badge: "danger", dot: "danger" };
    case "high": return { label: "High", badge: "warning", dot: "warning" };
    case "medium": return { label: "Medium", badge: "info", dot: "info" };
    case "low": return { label: "Low", badge: "neutral", dot: "muted" };
    default: return assertNever(s);
  }
}

export function evidenceRequestMeta(s: EvidenceRequestStatus): StatusMeta {
  switch (s) {
    case "requested": return { label: "Requested", badge: "neutral", dot: "muted" };
    case "provided": return { label: "Provided", badge: "info", dot: "info" };
    case "accepted": return { label: "Accepted", badge: "success", dot: "success" };
    case "rejected": return { label: "Rejected", badge: "danger", dot: "danger" };
    default: return assertNever(s);
  }
}

export function approvalMeta(s: ApprovalStatus): StatusMeta {
  switch (s) {
    case "approved": return { label: "Approved", badge: "success", dot: "success" };
    case "pending": return { label: "Pending", badge: "warning", dot: "warning" };
    case "rejected": return { label: "Rejected", badge: "danger", dot: "danger" };
    default: return assertNever(s);
  }
}
