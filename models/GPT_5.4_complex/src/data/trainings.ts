import { buildActivity, buildBase, makeId } from "@/data/shared";
import type { Person, Training } from "@/types/domain";

const titles = [
  "Security awareness", "Phishing simulation", "HIPAA essentials", "GDPR basics", "Secure coding",
  "Incident reporting", "Access control hygiene", "Vendor risk handling", "Privacy-by-design", "On-call escalation",
];

export function buildTrainings(people: Person[]) {
  return titles.map<Training>((title, index) =>
    buildBase(
      {
        id: makeId("trn", index + 1),
        kind: "training",
        title,
        ownerId: people[(index + 1) % people.length]!.id,
        completionRate: 62 + (index % 5) * 7,
        assignments: people.map((person, assignmentIndex) => ({
          id: makeId("tas", index * people.length + assignmentIndex + 1),
          personId: person.id,
          status: (["completed", "in_progress", "overdue"] as const)[(assignmentIndex + index) % 3]!,
          ...((assignmentIndex + index) % 3 === 0
            ? {
                completedAt: `2026-${String((assignmentIndex % 5) + 1).padStart(2, "0")}-15T12:00:00Z`,
              }
            : {}),
        })),
      },
      people[0]!.id,
      [buildActivity(makeId("trn", index + 1), "training", people[(index + 1) % people.length]!.id, "Training roster refreshed", -5 - index, 2300 + index)],
      -130 + index * 2,
    ),
  );
}
