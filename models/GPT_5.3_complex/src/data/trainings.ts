import type { Training } from "../types";
import { people } from "./people";
import { makeDate } from "./seed";

const names = [
  "Security awareness",
  "Phishing defense",
  "HIPAA essentials",
  "GDPR basics",
  "Secure coding",
  "Incident reporting",
  "Access control hygiene",
  "Data retention operations",
  "Vendor risk awareness",
  "Audit readiness"
];

export const trainings: Training[] = names.map((title, index) => {
  const id = `TRN-${(index + 1).toString().padStart(3, "0")}`;
  const assignments = people.map((person, personIndex) => ({
    personId: person.id,
    completed: (personIndex + index) % 4 !== 0,
    completedAt: makeDate(-20 + ((personIndex + index) % 15))
  }));
  const completed = assignments.filter((item) => item.completed).length;
  return {
    id,
    title,
    completionRate: Math.round((completed / assignments.length) * 100),
    assignments,
    createdAt: makeDate(-180 + index * 6),
    updatedAt: makeDate(-6 + (index % 5)),
    createdBy: "PER-001",
    activity: []
  };
});
