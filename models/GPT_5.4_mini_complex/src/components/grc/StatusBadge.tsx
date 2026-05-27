import { Badge, StatusDot } from "@/components/ui";
import type { ControlStatus, EvidenceStatus, RiskStatus, TaskState } from "@/types";

const controlTone: Record<ControlStatus, "neutral" | "success" | "warning" | "danger" | "info"> = {
  not_started: "neutral",
  in_progress: "info",
  implemented: "success",
  needs_review: "warning",
  failing: "danger",
};

const riskTone: Record<RiskStatus, "neutral" | "success" | "warning" | "danger" | "info"> = {
  identified: "neutral",
  assessed: "info",
  mitigating: "warning",
  accepted: "success",
  closed: "neutral",
};

const taskTone: Record<TaskState, "neutral" | "success" | "warning" | "danger" | "info"> = {
  todo: "neutral",
  in_progress: "info",
  blocked: "danger",
  in_review: "warning",
  done: "success",
};

export function ControlStatusBadge({ status }: { status: ControlStatus }): JSX.Element {
  return <Badge tone={controlTone[status]}><StatusDot tone={controlTone[status]} />{status.replaceAll("_", " ")}</Badge>;
}

export function RiskStatusBadge({ status }: { status: RiskStatus }): JSX.Element {
  return <Badge tone={riskTone[status]}><StatusDot tone={riskTone[status]} />{status.replaceAll("_", " ")}</Badge>;
}

export function EvidenceStatusBadge({ status }: { status: EvidenceStatus }): JSX.Element {
  const tone = status === "current" ? "success" : status === "expiring_soon" ? "warning" : status === "expired" ? "danger" : "neutral";
  return <Badge tone={tone}><StatusDot tone={tone} />{status.replaceAll("_", " ")}</Badge>;
}

export function TaskStatusBadge({ status }: { status: TaskState }): JSX.Element {
  return <Badge tone={taskTone[status]}><StatusDot tone={taskTone[status]} />{status.replaceAll("_", " ")}</Badge>;
}
