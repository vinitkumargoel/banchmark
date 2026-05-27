// file: src/data/tasks.ts
import type { Task } from "../types";
import { createRng, randomDate, pick, randomInt } from "./seed";
import { people } from "./people";
import { controls } from "./controls";
import { risks } from "./risks";

const rng = createRng(55555);
const now = new Date().toISOString();
const statuses = ["todo", "in_progress", "blocked", "in_review", "done"] as const;
const priorities = ["low", "medium", "high", "critical"] as const;

function generateTasks(): Task[] {
  const tasks: Task[] = [];
  const ownerIds = people.map((p) => p.id);
  const controlIds = controls.map((c) => c.id);
  const riskIds = risks.map((r) => r.id);

  for (let i = 0; i < 68; i++) {
    const entityType = pick(["control", "risk", "vendor", "audit", "evidence"] as const, rng);
    let entityId = "";
    if (entityType === "control") entityId = pick(controlIds, rng);
    else if (entityType === "risk") entityId = pick(riskIds, rng);
    else entityId = `EVD-${String(randomInt(1, 44, rng)).padStart(5, "0")}`;

    tasks.push({
      id: `TSK-${String(i + 1).padStart(5, "0")}`,
      title: pick([
        "Review and update control evidence", "Complete risk assessment worksheet",
        "Approve policy version", "Review vendor questionnaire response",
        "Update framework mapping", "Close audit finding",
        "Respond to evidence request", "Review incident post-mortem",
        "Assign training to new hires", "Test backup restoration",
        "Update firewall rules", "Complete internal audit walkthrough",
        "Review access logs", "Approve change request",
        "Document new control procedure", "Update risk treatment plan",
        "Validate encryption configuration", "Test incident response plan",
        "Review third-party risk report", "Complete compliance attestation",
      ], rng),
      description: `Auto-generated task #${i + 1}`,
      status: pick([...statuses], rng),
      priority: pick([...priorities], rng),
      assigneeId: pick(ownerIds, rng),
      entityType,
      entityId,
      dueDate: randomDate(1, 90, rng),
      activity: [],
      createdAt: randomDate(7, 180, rng),
      updatedAt: now,
      createdBy: "P-00001",
    });
  }
  return tasks;
}

export const tasks: Task[] = generateTasks();
export const myTasks = tasks.filter((t) => t.assigneeId === "P-00001");