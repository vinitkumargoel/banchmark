import { createRng } from "@/lib/random";
import { buildActivity, buildBase, makeId } from "@/data/shared";
import type {
  Audit,
  Control,
  Evidence,
  Person,
  Risk,
  Task,
  Training,
  Vendor,
} from "@/types/domain";

export function buildTasks(
  controls: Control[],
  evidence: Evidence[],
  risks: Risk[],
  vendors: Vendor[],
  audits: Audit[],
  trainings: Training[],
  people: Person[],
) {
  const rng = createRng("tasks");
  const linkPool = [
    ...controls.slice(0, 22).map((item) => ({ kind: "control" as const, entityId: item.id, label: item.id })),
    ...evidence.slice(0, 12).map((item) => ({ kind: "evidence" as const, entityId: item.id, label: item.name })),
    ...risks.slice(0, 10).map((item) => ({ kind: "risk" as const, entityId: item.id, label: item.id })),
    ...vendors.slice(0, 8).map((item) => ({ kind: "vendor" as const, entityId: item.id, label: item.name })),
    ...audits.slice(0, 6).map((item) => ({ kind: "audit" as const, entityId: item.id, label: item.name })),
    ...trainings.slice(0, 6).map((item) => ({ kind: "training" as const, entityId: item.id, label: item.title })),
  ];
  const states: Task["state"][] = ["todo", "in_progress", "blocked", "in_review", "done"];
  const priorities: Task["priority"][] = ["low", "medium", "high", "urgent"];

  return Array.from({ length: 68 }, (_, index) => {
    const link = rng.pick(linkPool);
    const assignee = people[(index + 1) % people.length]!;
    return buildBase<Task>(
      {
        id: makeId("tsk", index + 1),
        kind: "task",
        title: `Close follow-up ${index + 1}`,
        state: states[index % states.length]!,
        assigneeId: assignee.id,
        dueDate: `2026-${String((index % 6) + 6).padStart(2, "0")}-${String((index % 24) + 1).padStart(2, "0")}T12:00:00Z`,
        priority: priorities[index % priorities.length]!,
        entity: link,
      },
      people[0]!.id,
      [buildActivity(makeId("tsk", index + 1), "task", assignee.id, "Task status updated", -3 - index, 2500 + index)],
      -90 + index,
    );
  });
}
