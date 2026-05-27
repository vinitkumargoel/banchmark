import type { ActivityEvent } from "../types";
import { audits } from "./audits";
import { controls } from "./controls";
import { evidence } from "./evidence";
import { incidents } from "./incidents";
import { policies } from "./policies";
import { risks } from "./risks";
import { tasks } from "./tasks";
import { makeDate } from "./seed";

const entities = [
  ...controls.slice(0, 25).map((item) => ({ id: item.id, type: "control" as const })),
  ...risks.slice(0, 15).map((item) => ({ id: item.id, type: "risk" as const })),
  ...evidence.slice(0, 15).map((item) => ({ id: item.id, type: "evidence" as const })),
  ...audits.slice(0, 6).map((item) => ({ id: item.id, type: "audit" as const })),
  ...incidents.slice(0, 8).map((item) => ({ id: item.id, type: "incident" as const })),
  ...policies.slice(0, 8).map((item) => ({ id: item.id, type: "policy" as const })),
  ...tasks.slice(0, 13).map((item) => ({ id: item.id, type: "task" as const }))
];

export const activity: ActivityEvent[] = Array.from({ length: 120 }, (_, index) => {
  const target = entities[index % entities.length];
  return {
    id: `ACT-${(index + 1).toString().padStart(4, "0")}`,
    entityType: target?.type ?? "control",
    entityId: target?.id ?? controls[0]?.id ?? "CTL-04219",
    actorId: `PER-0${((index % 9) + 1).toString().padStart(2, "0")}`,
    action: [
      "updated status",
      "added evidence",
      "posted comment",
      "assigned owner",
      "completed task",
      "reviewed item"
    ][index % 6] as string,
    at: makeDate(-90 + index),
    meta: { source: "seed" }
  };
});
