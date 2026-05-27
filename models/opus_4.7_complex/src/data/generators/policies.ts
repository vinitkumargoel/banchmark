// file: src/data/generators/policies.ts
import type { Policy, PolicyVersion, PolicyApprover } from "@/types/policies";
import type { ApprovalStatus, PolicyState } from "@/types/enums";
import type { Person } from "@/types/people";
import { code, isoDaysAgo, isoOffsetDays, pick, pickN, randInt, weighted, type Rng } from "../seed";
import { activityEvent } from "../activity-util";

interface PSeed { name: string; category: string }
const SEED: PSeed[] = [
  { name: "Information Security Policy", category: "Governance" },
  { name: "Acceptable Use Policy", category: "Governance" },
  { name: "Access Control Policy", category: "Access" },
  { name: "Incident Response Plan", category: "Operations" },
  { name: "Vendor Management Policy", category: "Governance" },
  { name: "Data Retention Policy", category: "Data" },
  { name: "BYOD Policy", category: "Access" },
  { name: "Encryption Policy", category: "Security" },
  { name: "Vulnerability Management Policy", category: "Security" },
  { name: "Business Continuity Plan", category: "Operations" },
  { name: "Change Management Policy", category: "Operations" },
  { name: "Data Classification Policy", category: "Data" },
  { name: "Password Policy", category: "Access" },
  { name: "Remote Work Policy", category: "Governance" },
  { name: "Backup Policy", category: "Operations" },
  { name: "Logging & Monitoring Policy", category: "Security" },
  { name: "Privacy Policy", category: "Privacy" },
  { name: "Risk Management Policy", category: "Governance" },
];
const STATE_W: ReadonlyArray<readonly [PolicyState, number]> = [["published", 58], ["approved", 14], ["in_review", 14], ["draft", 9], ["retired", 5]];
const NOTES = ["Initial publication", "Annual review updates", "Clarified scope and roles", "Added encryption requirements", "Aligned with ISO 27001:2022"];

function clauses(name: string, reworded: boolean): string[] {
  const lower = name.toLowerCase();
  return [
    `1. Purpose: Establish requirements for ${lower} across the organization.`,
    "2. Scope: Applies to all employees, contractors, and information systems.",
    reworded
      ? "3. Roles: The security team owns and reviews this policy semi-annually."
      : "3. Roles: The security team owns this policy and reviews it annually.",
    "4. Requirements: Access is granted on a least-privilege basis.",
    "5. Requirements: Exceptions must be documented, time-bound, and approved.",
    "6. Enforcement: Violations may result in disciplinary action.",
    "7. Encryption: Sensitive data must be protected in transit and at rest.",
    "8. Monitoring: Compliance is verified through automated tooling.",
    "9. Training: Personnel complete annual security awareness training.",
  ];
}

function versions(rng: Rng, name: string, people: Person[]): PolicyVersion[] {
  const count = randInt(rng, 2, 4);
  return Array.from({ length: count }, (_, v) => {
    const lines = clauses(name, v > 0).slice(0, 6 + v);
    return {
      id: `pv-${name.length}-${v}`,
      version: `${v + 1}.0`,
      createdAt: isoDaysAgo((count - v) * randInt(rng, 60, 120), rng),
      authorId: pick(rng, people).id,
      notes: v === 0 ? "Initial publication" : pick(rng, NOTES),
      content: lines.join("\n"),
    };
  });
}

function approvers(rng: Rng, state: PolicyState, people: Person[]): PolicyApprover[] {
  const chosen = pickN(rng, people, randInt(rng, 2, 4));
  return chosen.map((p, i) => {
    let status: ApprovalStatus = "approved";
    if (state === "in_review") status = i === 0 ? "approved" : "pending";
    else if (state === "draft") status = "pending";
    return { personId: p.id, status, at: status === "approved" ? isoDaysAgo(randInt(rng, 5, 90), rng) : null };
  });
}

export function genPolicies(rng: Rng, people: Person[]): Policy[] {
  return SEED.map((p, i) => {
    const owner = pick(rng, people);
    const id = `pol-${i + 1}`;
    const codeStr = code("POL", i + 1, 3);
    const state = weighted(rng, STATE_W);
    const createdAt = isoDaysAgo(randInt(rng, 200, 500), rng);
    return {
      id,
      code: codeStr,
      name: p.name,
      category: p.category,
      state,
      ownerId: owner.id,
      versions: versions(rng, p.name, people),
      approvers: approvers(rng, state, people),
      nextReview: isoOffsetDays(randInt(rng, 10, 200), rng),
      createdAt,
      updatedAt: isoDaysAgo(randInt(rng, 1, 60), rng),
      createdBy: owner.id,
      activity: [activityEvent("created", owner.id, createdAt, `published ${p.name}`, "policy", id, codeStr)],
    };
  });
}
