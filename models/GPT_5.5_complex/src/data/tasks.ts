import type { Audit, Control, Evidence, Risk, Task, TaskPriority, TaskState, Vendor } from "../types/domain";
import { baseEntity, id, iso, pick } from "./helpers";

const states: TaskState[] = ["todo", "in_progress", "blocked", "in_review", "done"];
const priorities: TaskPriority[] = ["low", "medium", "high", "urgent"];
const verbs = ["Review", "Refresh", "Approve", "Collect", "Validate", "Escalate", "Map", "Close"] as const;

export function makeTasks(controls: Control[], risks: Risk[], vendors: Vendor[], audits: Audit[], evidence: Evidence[]): Task[] {
  return Array.from({ length: 68 }, (_, index) => {
    const target = targetFor(index, controls, risks, vendors, audits, evidence);
    return {
      ...baseEntity(id("TSK", 900 + index, 4), pick(["PER-001", "PER-002", "PER-003"], index), -100 + index),
      title: `${pick(verbs, index)} ${target.label}`,
      state: pick(states, index),
      priority: pick(priorities, index),
      assigneeId: pick(["PER-001", "PER-002", "PER-003", "PER-004", "PER-006", "PER-009"], index),
      entityType: target.type,
      entityId: target.id,
      dueDate: iso(2 + (index % 45)),
    };
  });
}

function targetFor(index: number, controls: Control[], risks: Risk[], vendors: Vendor[], audits: Audit[], evidence: Evidence[]) {
  const bucket = index % 5;
  if (bucket === 0) {
    const control = pick(controls, index);
    return { type: "control" as const, id: control.id, label: control.id };
  }
  if (bucket === 1) {
    const risk = pick(risks, index);
    return { type: "risk" as const, id: risk.id, label: risk.id };
  }
  if (bucket === 2) {
    const vendor = pick(vendors, index);
    return { type: "vendor" as const, id: vendor.id, label: vendor.name };
  }
  if (bucket === 3) {
    const audit = pick(audits, index);
    return { type: "audit" as const, id: audit.id, label: audit.name };
  }
  const item = pick(evidence, index);
  return { type: "evidence" as const, id: item.id, label: item.id };
}
