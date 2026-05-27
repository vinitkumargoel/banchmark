import type { EntityKind, Task } from "../types";
import { audits } from "./audits";
import { controls } from "./controls";
import { evidence } from "./evidence";
import { policies } from "./policies";
import { risks } from "./risks";
import { vendors } from "./vendors";
import { makeDate, pickFrom } from "./seed";

const states: Task["state"][] = ["todo", "in_progress", "blocked", "in_review", "done"];
const priorities: Task["priority"][] = ["p0", "p1", "p2", "p3"];

const links: Array<{ type: EntityKind; ids: string[] }> = [
  { type: "control", ids: controls.map((item) => item.id) },
  { type: "risk", ids: risks.map((item) => item.id) },
  { type: "vendor", ids: vendors.map((item) => item.id) },
  { type: "audit", ids: audits.map((item) => item.id) },
  { type: "evidence", ids: evidence.map((item) => item.id) },
  { type: "policy", ids: policies.map((item) => item.id) }
];

export const tasks: Task[] = Array.from({ length: 66 }, (_, index) => {
  const link = links[index % links.length] ?? links[0];
  if (!link) {
    throw new Error("Task link seed missing");
  }
  const entityId = pickFrom(link.ids, `task-link-${index}`);
  return {
    id: `TSK-${(index + 1).toString().padStart(4, "0")}`,
    title: `Task ${index + 1}: ${link.type} follow-up`,
    entityType: link.type,
    entityId,
    assigneeId: `PER-0${((index % 12) + 1).toString().padStart(2, "0")}`,
    dueAt: makeDate(-5 + (index % 45)),
    priority: priorities[index % priorities.length] as Task["priority"],
    state: states[index % states.length] as Task["state"],
    createdAt: makeDate(-90 + index),
    updatedAt: makeDate(-3 + (index % 8)),
    createdBy: "PER-001",
    activity: []
  };
});
