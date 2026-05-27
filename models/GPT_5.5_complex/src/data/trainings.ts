import type { Person, Training } from "../types/domain";
import { baseEntity, id, iso, pick } from "./helpers";

const trainings = [
  "Security awareness", "Phishing response", "HIPAA safeguards", "GDPR basics",
  "Secure coding", "Incident reporting", "Vendor handling", "Data classification",
  "Access review ownership", "Business continuity tabletop",
] as const;

export function makeTrainings(people: Person[]): Training[] {
  return trainings.map((title, index) => ({
    ...baseEntity(id("TRN", index + 1, 3), "PER-010", -210 + index),
    title,
    category: pick(["Annual", "Role-based", "Compliance", "Engineering"], index),
    ownerId: pick(["PER-001", "PER-008", "PER-010"], index),
    assignments: people.map((person, personIndex) => {
      const state = pick(["assigned", "complete", "overdue"] as const, personIndex + index);
      return {
        personId: person.id,
        status: state,
        ...(state === "complete" ? { completedAt: iso(-4 - personIndex) } : {}),
      };
    }),
  }));
}
