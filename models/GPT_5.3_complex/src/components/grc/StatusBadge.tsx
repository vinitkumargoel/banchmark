import { Badge } from "../ui";
import type { ControlStatus, EvidenceStatus, RiskStatus } from "../../types";

function tone(status: string): "default" | "success" | "warning" | "danger" | "info" {
  if (status === "implemented" || status === "current" || status === "closed") return "success";
  if (status === "failing" || status === "expired") return "danger";
  if (status === "needs_review" || status === "expiring_soon") return "warning";
  if (status === "in_progress" || status === "assessed") return "info";
  return "default";
}

interface StatusBadgeProps {
  status: ControlStatus | EvidenceStatus | RiskStatus | string;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return <Badge tone={tone(status)}>{status.replace(/_/g, " ")}</Badge>;
}
