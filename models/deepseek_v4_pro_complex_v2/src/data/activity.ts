// file: src/data/activity.ts
import type { ActivityEvent } from "../types";
import { createRng, randomDate, pick } from "./seed";
import { people } from "./people";

const rng = createRng(66666);

const actionTemplates = [
  { action: "created", template: "created {entity}" },
  { action: "updated", template: "updated {entity} status" },
  { action: "reviewed", template: "completed review of {entity}" },
  { action: "assigned", template: "assigned {entity} to {person}" },
  { action: "completed", template: "completed {entity} evidence collection" },
  { action: "approved", template: "approved {entity}" },
  { action: "rejected", template: "rejected {entity} finding" },
  { action: "escalated", template: "escalated {entity}" },
  { action: "mitigated", template: "mitigated {entity}" },
  { action: "closed", template: "closed {entity}" },
];

function generateActivity(count: number): ActivityEvent[] {
  const personList = people;
  const events: ActivityEvent[] = [];

  for (let i = 0; i < count; i++) {
    const person = pick(personList, rng);
    const at = pick(actionTemplates, rng);
    const entityId = `CTL-${String((i % 80) + 1).padStart(5, "0")}`;
    const entityType = pick(["control", "risk", "vendor", "audit", "incident", "policy", "evidence", "task"] as const, rng);

    events.push({
      id: `ACT-${String(i + 1).padStart(5, "0")}`,
      entityType,
      entityId,
      actorId: person.id,
      actorName: person.name,
      action: at.action,
      description: at.template.replace("{entity}", entityType).replace("{person}", person.name),
      timestamp: randomDate(0, 90, rng),
    });
  }

  events.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  return events;
}

export const activityFeed: ActivityEvent[] = generateActivity(200);
export const recentActivity = activityFeed.slice(0, 20);