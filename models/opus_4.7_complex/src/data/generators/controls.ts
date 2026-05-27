// file: src/data/generators/controls.ts
import type { Control } from "@/types/controls";
import type { Comment } from "@/types/core";
import type { ControlStatus, FrameworkKey } from "@/types/enums";
import type { FrameworkRequirementRef } from "@/types/frameworks";
import type { Person } from "@/types/people";
import { code, isoDaysAgo, isoOffsetDays, pick, randInt, weighted, type Rng } from "../seed";
import { FRAMEWORK_DEFS, type SectionDef } from "./frameworks";
import { activityEvent, commentId } from "../activity-util";

const N = 130;

const DOMAINS = [
  "Logical access provisioning", "Privileged access management", "MFA enforcement", "Access reviews",
  "Encryption at rest", "Encryption in transit", "Key management", "Endpoint protection",
  "Vulnerability management", "Patch management", "Change management approvals", "Peer code review",
  "CI/CD pipeline security", "Backup & recovery", "Centralized logging", "Security monitoring",
  "Incident response runbooks", "Security awareness training", "Vendor risk reviews", "Data retention",
  "Data classification", "Network segmentation", "Firewall configuration", "Secrets management",
  "Audit logging", "Penetration testing", "Business continuity", "Disaster recovery",
  "Asset inventory", "Onboarding provisioning", "Offboarding deprovisioning", "Password policy",
  "Session management", "Physical access controls", "Visitor management", "Production access approval",
  "Database access controls", "API authentication", "Container image scanning", "Infrastructure-as-code review",
];
const SCOPES = [
  "production systems", "customer-data services", "corporate endpoints", "cloud infrastructure",
  "the CI/CD pipeline", "developer workstations", "third-party integrations", "the data warehouse",
  "internal applications", "the cardholder data environment",
];
const INTENTS = [
  "restrict access to authorized personnel",
  "protect the confidentiality of customer data",
  "detect and respond to anomalous activity",
  "ensure changes are reviewed and approved before release",
  "maintain the integrity of production systems",
];
const GUIDANCE = [
  "Configure the control in the relevant system and document the standard operating procedure.",
  "Enable the setting organization-wide and enforce it through policy and tooling.",
  "Automate enforcement where possible; review and ticket exceptions every month.",
];
const TESTS = [
  "Inspect system configuration and a sample of records across the audit period.",
  "Re-perform the control for a sample population and confirm evidence is retained.",
  "Observe the control operating and corroborate with system-generated logs.",
];
const STATUS_W: ReadonlyArray<readonly [ControlStatus, number]> = [
  ["implemented", 55], ["in_progress", 20], ["needs_review", 10], ["failing", 8], ["not_started", 7],
];

function frameworksFor(i: number): FrameworkKey[] {
  const fw: FrameworkKey[] = [];
  if (i < 64) fw.push("soc2");
  if (i % 2 === 0 && i < 108) fw.push("iso27001");
  if (i % 5 === 0) fw.push("hipaa");
  if (i % 7 === 0) fw.push("gdpr");
  if (i % 6 === 1) fw.push("pci_dss");
  if (fw.length === 0) fw.push(i < 108 ? "iso27001" : "soc2");
  return fw.slice(0, 3);
}

function reqRef(rng: Rng, fwKey: FrameworkKey): FrameworkRequirementRef {
  const def = FRAMEWORK_DEFS.find((d) => d.key === fwKey)!;
  const section: SectionDef = pick(rng, def.sections);
  return { framework: fwKey, sectionId: section.id, requirementId: pick(rng, section.reqs) };
}

function seedComments(rng: Rng, people: Person[]): Comment[] {
  if (rng() > 0.32) return [];
  const a = pick(rng, people);
  const b = pick(rng, people);
  const out: Comment[] = [
    { id: commentId(), authorId: a.id, body: "Pulled the latest config export — looks aligned with the policy.", mentions: [], createdAt: isoDaysAgo(randInt(rng, 4, 40), rng) },
  ];
  if (rng() > 0.5) {
    out.push({
      id: commentId(),
      authorId: b.id,
      body: `Thanks @[${a.name}](${a.id}) — I'll re-run the test before the next review.`,
      mentions: [a.id],
      createdAt: isoDaysAgo(randInt(rng, 1, 3), rng),
    });
  }
  return out;
}

export function genControls(rng: Rng, people: Person[]): Control[] {
  return Array.from({ length: N }, (_, i) => {
    const domain = DOMAINS[i % DOMAINS.length]!;
    const scope = SCOPES[(i * 7 + Math.floor(i / DOMAINS.length)) % SCOPES.length]!;
    const name = `${domain} for ${scope}`;
    const status = weighted(rng, STATUS_W);
    const owner = pick(rng, people);
    const cadence = pick(rng, [90, 180, 365]);
    const reviewed = status === "not_started" ? null : isoDaysAgo(randInt(rng, 5, cadence - 10), rng);
    const id = `ctl-${i + 1}`;
    const codeStr = code("CTL", 4001 + i * 13, 5);
    const reqs = frameworksFor(i).map((fw) => reqRef(rng, fw));
    const createdAt = isoDaysAgo(randInt(rng, 120, 400), rng);
    const activity = [
      activityEvent("created", owner.id, createdAt, `created ${codeStr}`, "control", id, codeStr),
    ];
    if (reviewed) {
      activity.push(activityEvent("reviewed", owner.id, reviewed, `reviewed ${codeStr}`, "control", id, codeStr));
    }
    return {
      id,
      code: codeStr,
      name,
      description: `${name} are designed and operating to ${pick(rng, INTENTS)}.`,
      implementationGuidance: pick(rng, GUIDANCE),
      testProcedure: pick(rng, TESTS),
      status,
      ownerId: owner.id,
      frameworkRequirements: reqs,
      evidenceIds: [],
      lastReviewed: reviewed,
      nextReview: reviewed ? isoOffsetDays(randInt(rng, 5, 80), rng) : null,
      reviewCadenceDays: cadence,
      comments: seedComments(rng, people),
      createdAt,
      updatedAt: reviewed ?? createdAt,
      createdBy: owner.id,
      activity,
    };
  });
}
