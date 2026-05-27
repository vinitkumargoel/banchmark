import type { Training } from "@/types";
import { dateForIndex, makeId } from "./shared";
import { people } from "./people";

const titles = [
  "Security awareness",
  "Phishing simulation",
  "HIPAA basics",
  "GDPR basics",
  "Secure coding",
  "Incident reporting",
  "Vendor review",
  "Access review",
  "Privacy handling",
  "Business continuity",
];

export function buildTrainings(): Record<string, Training> {
  const personIds = Object.keys(people);
  return Object.fromEntries(
    titles.map((title, index) => {
      const assignments = personIds.slice(index % 5, index % 5 + 8).map((personId, assignmentIndex) => ({
        id: `${makeId("TRN", index)}-asg-${assignmentIndex + 1}`,
        personId,
        ...(assignmentIndex < 4 ? { completedAt: dateForIndex(-30 + index * 2 + assignmentIndex) } : {}),
      }));
      return [
        makeId("TRN", index),
        {
          id: makeId("TRN", index),
          createdAt: dateForIndex(-100 + index * 4),
          updatedAt: dateForIndex(-100 + index * 4),
          createdBy: personIds[index % personIds.length]!,
          activity: [],
          title,
          audience: index % 2 === 0 ? "All staff" : "Engineering",
          completionRate: 45 + index * 5,
          ownerId: personIds[(index + 2) % personIds.length]!,
          assignments,
        },
      ];
    }),
  );
}

export const trainings = buildTrainings();
