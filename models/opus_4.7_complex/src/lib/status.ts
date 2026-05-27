// file: src/lib/status.ts
import { assertNever, type Priority } from "@/types/core";
import type {
  ControlStatus,
  EvidenceStatus,
  RiskStatus,
  TaskState,
  TrainingStatus,
} from "@/types/enums";
import type { BadgeTone } from "@/components/ui/Badge";
import type { DotTone } from "@/components/ui/StatusDot";

export interface StatusMeta {
  label: string;
  badge: BadgeTone;
  dot: DotTone;
}

export function controlStatusMeta(s: ControlStatus): StatusMeta {
  switch (s) {
    case "not_started": return { label: "Not started", badge: "neutral", dot: "muted" };
    case "in_progress": return { label: "In progress", badge: "info", dot: "info" };
    case "implemented": return { label: "Implemented", badge: "success", dot: "success" };
    case "needs_review": return { label: "Needs review", badge: "warning", dot: "warning" };
    case "failing": return { label: "Failing", badge: "danger", dot: "danger" };
    default: return assertNever(s);
  }
}

export function evidenceStatusMeta(s: EvidenceStatus): StatusMeta {
  switch (s) {
    case "current": return { label: "Current", badge: "success", dot: "success" };
    case "expiring_soon": return { label: "Expiring soon", badge: "warning", dot: "warning" };
    case "expired": return { label: "Expired", badge: "danger", dot: "danger" };
    case "missing": return { label: "Missing", badge: "neutral", dot: "muted" };
    default: return assertNever(s);
  }
}

export function riskStatusMeta(s: RiskStatus): StatusMeta {
  switch (s) {
    case "identified": return { label: "Identified", badge: "neutral", dot: "muted" };
    case "assessed": return { label: "Assessed", badge: "info", dot: "info" };
    case "mitigating": return { label: "Mitigating", badge: "warning", dot: "warning" };
    case "accepted": return { label: "Accepted", badge: "success", dot: "success" };
    case "closed": return { label: "Closed", badge: "neutral", dot: "neutral" };
    default: return assertNever(s);
  }
}

export function taskStateMeta(s: TaskState): StatusMeta {
  switch (s) {
    case "todo": return { label: "To do", badge: "neutral", dot: "muted" };
    case "in_progress": return { label: "In progress", badge: "info", dot: "info" };
    case "blocked": return { label: "Blocked", badge: "danger", dot: "danger" };
    case "in_review": return { label: "In review", badge: "warning", dot: "warning" };
    case "done": return { label: "Done", badge: "success", dot: "success" };
    default: return assertNever(s);
  }
}

export function trainingStatusMeta(s: TrainingStatus): StatusMeta {
  switch (s) {
    case "not_started": return { label: "Not started", badge: "neutral", dot: "muted" };
    case "in_progress": return { label: "In progress", badge: "info", dot: "info" };
    case "completed": return { label: "Completed", badge: "success", dot: "success" };
    default: return assertNever(s);
  }
}

export function priorityMeta(p: Priority): StatusMeta {
  switch (p) {
    case "low": return { label: "Low", badge: "neutral", dot: "muted" };
    case "medium": return { label: "Medium", badge: "info", dot: "info" };
    case "high": return { label: "High", badge: "warning", dot: "warning" };
    case "urgent": return { label: "Urgent", badge: "danger", dot: "danger" };
    default: return assertNever(p);
  }
}
