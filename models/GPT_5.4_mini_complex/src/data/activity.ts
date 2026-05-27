import type { ActivityEvent, EntityCollections } from "@/types";
import { dateForIndex, makeId } from "./shared";

export function buildActivityFeed(collections: EntityCollections): ActivityEvent[] {
  const peopleIds = Object.keys(collections.people);
  const seedEvents: ActivityEvent[] = [
    ...Object.values(collections.people).map((person) => ({
      id: `${person.id}-activity`,
      entityType: "person",
      entityId: person.id,
      actorId: person.id,
      action: "created profile",
      createdAt: person.createdAt,
      detail: person.role,
    })),
    ...Object.values(collections.controls).slice(0, 30).map((control, index) => ({
      id: `${control.id}-activity`,
      entityType: "control",
      entityId: control.id,
      actorId: control.ownerId,
      action: "created control",
      createdAt: control.createdAt,
      detail: control.name,
    })),
    ...Object.values(collections.risks).slice(0, 12).map((risk) => ({
      id: `${risk.id}-activity`,
      entityType: "risk",
      entityId: risk.id,
      actorId: risk.ownerId,
      action: "created risk",
      createdAt: risk.createdAt,
      detail: risk.title,
    })),
  ];

  const backgroundEvents: ActivityEvent[] = Array.from({ length: 90 }, (_, index) => {
    const controlIds = Object.keys(collections.controls);
    const controlId = controlIds[index % controlIds.length]!;
    return {
      id: makeId("ACT", index),
      entityType: "control",
      entityId: controlId,
      actorId: peopleIds[index % peopleIds.length]!,
      action: index % 3 === 0 ? "reviewed evidence" : index % 3 === 1 ? "updated owner assignment" : "closed comment thread",
      createdAt: dateForIndex(-89 + index),
      detail: `Daily compliance activity ${index + 1}`,
    };
  });

  return [...seedEvents, ...backgroundEvents].sort((left, right) => right.createdAt.localeCompare(left.createdAt));
}
