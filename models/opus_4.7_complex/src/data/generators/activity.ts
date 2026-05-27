// file: src/data/generators/activity.ts
import type { ActivityEvent, ActivityKind, EntityRef } from "@/types/core";
import type { Person } from "@/types/people";
import { isoDaysAgo, pick, randInt, type Rng } from "../seed";
import { activityEvent } from "../activity-util";

const VERB: Partial<Record<ActivityKind, string>> = {
  updated: "updated",
  status_changed: "changed the status of",
  commented: "commented on",
  evidence_collected: "collected evidence for",
  reviewed: "reviewed",
  assigned: "was assigned",
  approved: "approved",
  linked: "linked a control to",
};
const KINDS = Object.keys(VERB) as ActivityKind[];

/** 90 days of dated background activity for trend charts + the recent feed. */
export function genBackgroundActivity(rng: Rng, refs: EntityRef[], people: Person[]): ActivityEvent[] {
  return Array.from({ length: 220 }, () => {
    const ref = pick(rng, refs);
    const kind = pick(rng, KINDS);
    const actor = pick(rng, people);
    return activityEvent(kind, actor.id, isoDaysAgo(randInt(rng, 0, 90), rng), `${VERB[kind]} ${ref.label}`, ref.type, ref.id, ref.label);
  });
}
