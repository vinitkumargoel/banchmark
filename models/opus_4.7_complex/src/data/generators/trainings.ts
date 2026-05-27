// file: src/data/generators/trainings.ts
import type { Training, TrainingAssignment } from "@/types/trainings";
import type { TrainingStatus } from "@/types/enums";
import type { Person } from "@/types/people";
import { code, isoDaysAgo, isoOffsetDays, pick, randInt, weighted, type Rng } from "../seed";
import { activityEvent } from "../activity-util";

interface TSeed { name: string; category: string }
const SEED: TSeed[] = [
  { name: "Security Awareness 2026", category: "Security" },
  { name: "Phishing Simulation", category: "Security" },
  { name: "HIPAA Privacy & Security", category: "Compliance" },
  { name: "GDPR Fundamentals", category: "Privacy" },
  { name: "Secure Coding Practices", category: "Engineering" },
  { name: "Incident Reporting", category: "Operations" },
  { name: "Data Handling & Classification", category: "Data" },
  { name: "Acceptable Use Refresher", category: "Security" },
  { name: "Insider Threat Awareness", category: "Security" },
  { name: "Vendor Risk Basics", category: "Compliance" },
];
const STATUS_W: ReadonlyArray<readonly [TrainingStatus, number]> = [["completed", 62], ["in_progress", 24], ["not_started", 14]];

export function genTrainings(rng: Rng, people: Person[]): Training[] {
  return SEED.map((t, i) => {
    const owner = pick(rng, people);
    const id = `trn-${i + 1}`;
    const codeStr = code("TRN", i + 1, 3);
    const assignments: TrainingAssignment[] = people.map((p) => {
      const status = weighted(rng, STATUS_W);
      return { personId: p.id, status, completedAt: status === "completed" ? isoDaysAgo(randInt(rng, 2, 120), rng) : null };
    });
    const createdAt = isoDaysAgo(randInt(rng, 120, 300), rng);
    return {
      id,
      code: codeStr,
      name: t.name,
      description: `${t.name} — assigned to all staff with annual renewal.`,
      category: t.category,
      ownerId: owner.id,
      dueDate: isoOffsetDays(randInt(rng, 5, 90), rng),
      assignments,
      createdAt,
      updatedAt: isoDaysAgo(randInt(rng, 1, 40), rng),
      createdBy: owner.id,
      activity: [activityEvent("created", owner.id, createdAt, `assigned ${t.name}`, "training", id, codeStr)],
    };
  });
}
