import type { ControlStatus } from "../../types";
import { Badge } from "../ui/Badge";
import type { BadgeVariant } from "../ui/Badge";
import { CONTROL_STATUS_LABELS } from "../../types";

const STATUS_VARIANT: Record<ControlStatus, BadgeVariant> = {
  not_started: "default",
  in_progress: "info",
  implemented: "success",
  needs_review: "warning",
  failing: "danger",
};

interface ControlStatusBadgeProps {
  status: ControlStatus;
  size?: "sm" | "md";
}

export function ControlStatusBadge({ status }: ControlStatusBadgeProps) {
  return (
    <Badge variant={STATUS_VARIANT[status]}>
      {CONTROL_STATUS_LABELS[status]}
    </Badge>
  );
}
