import type { AuditState, ControlStatus, EvidenceStatus, IncidentSeverity, IncidentState, PolicyState, RiskStatus, TaskPriority, TaskState, VendorTier } from "../../types/domain";
import { auditStateLabel, controlStatusLabel, evidenceStatusLabel, incidentStateLabel, policyStateLabel, riskStatusLabel, taskStateLabel } from "../../types/status";
import { Badge } from "../ui";

type Tone = "neutral" | "success" | "warning" | "danger" | "info";

export function ControlStatusBadge({ status }: { status: ControlStatus }) {
  return <Badge tone={statusTone(status)}>{controlStatusLabel(status)}</Badge>;
}

export function EvidenceStatusBadge({ status }: { status: EvidenceStatus }) {
  return <Badge tone={status === "current" ? "success" : status === "expiring_soon" ? "warning" : "danger"}>{evidenceStatusLabel(status)}</Badge>;
}

export function RiskStatusBadge({ status }: { status: RiskStatus }) {
  return <Badge tone={status === "closed" || status === "accepted" ? "success" : status === "mitigating" ? "info" : "warning"}>{riskStatusLabel(status)}</Badge>;
}

export function AuditStateBadge({ state }: { state: AuditState }) {
  return <Badge tone={state === "closed" || state === "issued" ? "success" : "info"}>{auditStateLabel(state)}</Badge>;
}

export function IncidentBadge({ severity, state }: { severity?: IncidentSeverity; state?: IncidentState }) {
  if (severity) return <Badge tone={severity === "sev1" || severity === "sev2" ? "danger" : "warning"}>{severity.toUpperCase()}</Badge>;
  return <Badge tone={state === "closed" || state === "resolved" ? "success" : "warning"}>{incidentStateLabel(state ?? "open")}</Badge>;
}

export function PolicyBadge({ state }: { state: PolicyState }) {
  return <Badge tone={state === "published" || state === "approved" ? "success" : "warning"}>{policyStateLabel(state)}</Badge>;
}

export function TaskStateBadge({ state }: { state: TaskState }) {
  return <Badge tone={state === "done" ? "success" : state === "blocked" ? "danger" : "info"}>{taskStateLabel(state)}</Badge>;
}

export function PriorityBadge({ priority }: { priority: TaskPriority }) {
  return <Badge tone={priority === "urgent" || priority === "high" ? "danger" : priority === "medium" ? "warning" : "neutral"}>{priority}</Badge>;
}

export function TierBadge({ tier }: { tier: VendorTier }) {
  return <Badge tone={tier === "critical" ? "danger" : tier === "high" ? "warning" : tier === "medium" ? "info" : "neutral"}>{tier}</Badge>;
}

function statusTone(status: ControlStatus): Tone {
  if (status === "implemented") return "success";
  if (status === "failing") return "danger";
  if (status === "needs_review") return "warning";
  if (status === "in_progress") return "info";
  return "neutral";
}
