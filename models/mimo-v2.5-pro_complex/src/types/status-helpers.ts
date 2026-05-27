import type { ControlStatus, RiskStatus, IncidentState, IncidentSeverity, EvidenceStatus } from "./enums";

export function getStatusColor(status: ControlStatus): "success" | "warning" | "danger" | "info" | "default" {
  switch (status) {
    case "implemented": return "success";
    case "in_progress": return "info";
    case "needs_review": return "warning";
    case "failing": return "danger";
    case "not_started": return "default";
    default: { const _exhaustive: never = status; return _exhaustive; }
  }
}

export function getRiskStatusColor(status: RiskStatus): "success" | "warning" | "danger" | "info" | "default" {
  switch (status) {
    case "closed": return "success";
    case "accepted": case "mitigating": return "info";
    case "assessed": return "warning";
    case "identified": return "danger";
    default: { const _exhaustive: never = status; return _exhaustive; }
  }
}

export function getIncidentStateColor(state: IncidentState): "success" | "warning" | "danger" | "info" | "default" {
  switch (state) {
    case "closed": case "resolved": return "success";
    case "mitigated": return "info";
    case "investigating": return "warning";
    case "open": return "danger";
    default: { const _exhaustive: never = state; return _exhaustive; }
  }
}

export function getSeverityColor(severity: IncidentSeverity): string {
  switch (severity) {
    case "sev1": return "var(--severity-critical)";
    case "sev2": return "var(--severity-high)";
    case "sev3": return "var(--severity-medium)";
    case "sev4": return "var(--severity-low)";
    default: { const _exhaustive: never = severity; return _exhaustive; }
  }
}

export function getEvidenceStatusColor(status: EvidenceStatus): "success" | "warning" | "danger" | "info" | "default" {
  switch (status) {
    case "current": return "success";
    case "expiring_soon": return "warning";
    case "expired": case "missing": return "danger";
    default: { const _exhaustive: never = status; return _exhaustive; }
  }
}
