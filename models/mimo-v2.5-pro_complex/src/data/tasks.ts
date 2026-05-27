import type { Task, TaskState, TaskPriority } from "../types";

const states: TaskState[] = ["todo", "in_progress", "blocked", "in_review", "done"];
const priorities: TaskPriority[] = ["low", "medium", "high", "critical"];


const taskTemplates = [
  { title: "Review access control implementation", entityType: "control" as const },
  { title: "Collect evidence for SOC 2 control", entityType: "evidence" as const },
  { title: "Update risk assessment documentation", entityType: "risk" as const },
  { title: "Complete vendor security questionnaire", entityType: "vendor" as const },
  { title: "Prepare audit response documentation", entityType: "audit" as const },
  { title: "Investigate security incident findings", entityType: "incident" as const },
  { title: "Implement MFA for production access", entityType: "control" as const },
  { title: "Review and update incident response plan", entityType: "incident" as const },
  { title: "Conduct quarterly access review", entityType: "control" as const },
  { title: "Submit evidence for ISO 27001 audit", entityType: "evidence" as const },
  { title: "Draft vendor risk assessment report", entityType: "vendor" as const },
  { title: "Remediate audit findings from Q3", entityType: "audit" as const },
  { title: "Update data retention procedures", entityType: "control" as const },
  { title: "Review encryption key rotation", entityType: "control" as const },
  { title: "Complete HIPAA training certification", entityType: "evidence" as const },
  { title: "Test backup restoration procedures", entityType: "control" as const },
  { title: "Validate network segmentation changes", entityType: "control" as const },
  { title: "Review third-party dependency vulnerabilities", entityType: "risk" as const },
  { title: "Update business continuity plan", entityType: "risk" as const },
  { title: "Prepare PCI DSS evidence package", entityType: "evidence" as const },
];

const assigneeIds = ["p01", "p02", "p03", "p04", "p05", "p07", "p08", "p09", "p13", "p14", "p15"];

export function createTasks(controlIds: string[]): Task[] {
  const tasks: Task[] = [];

  for (let i = 0; i < 65; i++) {
    const seed = i * 13 + 7;
    const template = taskTemplates[seed % taskTemplates.length]!;
    const state = states[seed % states.length]!;
    const priority = priorities[seed % priorities.length]!;
    const assigneeId = assigneeIds[seed % assigneeIds.length]!;
    const entityId = template.entityType === "control"
      ? controlIds[seed % controlIds.length]!
      : `${template.entityType.toUpperCase().slice(0, 3)}-${String((seed % 35) + 1).padStart(5, "0")}`;

    const daysAgo = (seed % 60) + 1;
    const createdAt = new Date(Date.now() - daysAgo * 86400000).toISOString();
    const dueDate = new Date(Date.now() + ((seed % 30) - 10) * 86400000).toISOString();

    tasks.push({
      id: `TSK-${String(i + 1).padStart(5, "0")}`,
      title: `${template.title} #${i + 1}`,
      description: `Task: ${template.title}. Assigned for completion as part of the compliance program.`,
      state,
      priority,
      assigneeId,
      entityId,
      entityType: template.entityType,
      entityName: entityId,
      dueDate,
      createdAt,
      updatedAt: createdAt,
      createdBy: "p01",
      activity: [],
    });
  }

  return tasks;
}
