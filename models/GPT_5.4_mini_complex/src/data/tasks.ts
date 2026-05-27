import type { Task } from "@/types";
import { dateForIndex, makeId } from "./shared";
import { controlsBuild } from "./controls";
import { risks } from "./risks";
import { vendors } from "./vendors";
import { audits } from "./audits";
import { evidence } from "./evidence";
import { policies } from "./policies";
import { incidents } from "./incidents";
import { trainings } from "./trainings";
import { people } from "./people";

const priorities: Task["priority"][] = ["low", "medium", "high", "urgent"];
const statuses: Task["status"][] = ["todo", "in_progress", "blocked", "in_review", "done"];

const entityPools = [
  ["control", Object.keys(controlsBuild.controls)],
  ["risk", Object.keys(risks)],
  ["vendor", Object.keys(vendors)],
  ["audit", Object.keys(audits)],
  ["evidence", Object.keys(evidence)],
  ["policy", Object.keys(policies)],
  ["incident", Object.keys(incidents)],
  ["training", Object.keys(trainings)],
] as const;

export function buildTasks(): Record<string, Task> {
  const personIds = Object.keys(people);
  return Object.fromEntries(
    Array.from({ length: 72 }, (_, index) => {
      const [entityType, entityIds] = entityPools[index % entityPools.length]!;
      const id = makeId("TSK", index);
      return [
        id,
        {
          id,
          createdAt: dateForIndex(-75 + index),
          updatedAt: dateForIndex(-75 + index),
          createdBy: personIds[index % personIds.length]!,
          activity: [],
          title: `${entityType.charAt(0).toUpperCase() + entityType.slice(1)} follow-up ${index + 1}`,
          entityType,
          entityId: entityIds[index % entityIds.length]!,
          assigneeId: personIds[(index + 4) % personIds.length]!,
          dueAt: dateForIndex(7 + index),
          priority: priorities[index % priorities.length]!,
          status: statuses[index % statuses.length]!,
        },
      ];
    }),
  );
}

export const tasks = buildTasks();
