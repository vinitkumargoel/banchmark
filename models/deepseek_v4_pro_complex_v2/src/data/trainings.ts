// file: src/data/trainings.ts
import type { Training } from "../types";
import { createRng, randomDate, pick, randomInt } from "./seed";
import { people } from "./people";

const rng = createRng(44444);
const now = new Date().toISOString();

const trainingTemplates = [
  { name: "Security Awareness Training", category: "Security" },
  { name: "Phishing Awareness", category: "Security" },
  { name: "HIPAA Privacy & Security", category: "Compliance" },
  { name: "GDPR Basics", category: "Compliance" },
  { name: "Secure Coding Practices", category: "Engineering" },
  { name: "Incident Reporting", category: "Security" },
  { name: "PCI DSS Essentials", category: "Compliance" },
  { name: "Data Privacy Fundamentals", category: "Privacy" },
  { name: "Social Engineering Defense", category: "Security" },
  { name: "Vendor Risk Management", category: "Security" },
];

function generateTrainings(): Training[] {
  return trainingTemplates.map((tt, i) => {
    const personIds = people.map((p) => p.id);
    const assignments = personIds.slice(0, randomInt(8, 15, rng)).map((pid) => ({
      personId: pid,
      completed: rng() > 0.15,
      completedAt: rng() > 0.15 ? randomDate(1, 90, rng) : null,
      score: rng() > 0.15 ? randomInt(70, 100, rng) : null,
    }));

    return {
      id: `TRN-${String(i + 1).padStart(5, "0")}`,
      name: tt.name,
      description: `${tt.name} — annual mandatory training for relevant personnel.`,
      category: tt.category,
      dueDays: pick([30, 60, 90], rng),
      assignments,
      activity: [],
      createdAt: randomDate(30, 180, rng),
      updatedAt: now,
      createdBy: "P-00001",
    };
  });
}

export const trainings: Training[] = generateTrainings();