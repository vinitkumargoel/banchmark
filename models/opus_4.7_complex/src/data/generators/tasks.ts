// file: src/data/generators/tasks.ts
import type { Task } from "@/types/tasks";
import type { EntityRef, Priority } from "@/types/core";
import type { TaskState } from "@/types/enums";
import type { Person } from "@/types/people";
import { code, isoDaysAgo, isoOffsetDays, pick, randInt, weighted, type Rng } from "../seed";
import { activityEvent } from "../activity-util";

const N = 72;
const STATE_W: ReadonlyArray<readonly [TaskState, number]> = [["todo", 26], ["in_progress", 24], ["blocked", 10], ["in_review", 14], ["done", 26]];
const PRIORITY_W: ReadonlyArray<readonly [Priority, number]> = [["low", 28], ["medium", 38], ["high", 24], ["urgent", 10]];
const VERBS = ["Remediate", "Collect evidence for", "Review", "Update owner on", "Re-test", "Document", "Close out", "Investigate"];

/**
 * 72 tasks linked to real entities. The first 8 are assigned to the current
 * user so the Overview "My tasks" panel always has exactly 8 rows.
 */
export function genTasks(rng: Rng, refs: EntityRef[], people: Person[], currentUserId: string): Task[] {
  const others = people.filter((p) => p.id !== currentUserId);
  return Array.from({ length: N }, (_, i) => {
    const ref = pick(rng, refs);
    const assigneeId = i < 8 ? currentUserId : pick(rng, others).id;
    const id = `tsk-${i + 1}`;
    const codeStr = code("TSK", i + 1, 3);
    const state = i < 8 ? weighted(rng, [["todo", 30], ["in_progress", 40], ["in_review", 20], ["blocked", 10]] as ReadonlyArray<readonly [TaskState, number]>) : weighted(rng, STATE_W);
    const createdAt = isoDaysAgo(randInt(rng, 2, 90), rng);
    return {
      id,
      code: codeStr,
      title: `${pick(rng, VERBS)} ${ref.label}`,
      state,
      priority: weighted(rng, PRIORITY_W),
      assigneeId,
      dueDate: isoOffsetDays(randInt(rng, -8, 45), rng),
      entityType: ref.type,
      entityId: ref.id,
      entityLabel: ref.label,
      createdAt,
      updatedAt: isoDaysAgo(randInt(rng, 0, 10), rng),
      createdBy: pick(rng, people).id,
      activity: [activityEvent("created", assigneeId, createdAt, `created ${codeStr}`, "task", id, codeStr)],
    };
  });
}
