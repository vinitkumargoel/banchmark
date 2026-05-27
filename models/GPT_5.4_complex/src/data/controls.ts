import { createRng } from "@/lib/random";
import { buildActivity, buildBase, buildComment, makeId } from "@/data/shared";
import type { Control, Framework, FrameworkRequirement, Person } from "@/types/domain";

const titles = [
  "Privileged access review",
  "Customer data encryption at rest",
  "Production deploy approval",
  "Incident severity triage",
  "Security awareness cadence",
  "Vendor due diligence review",
  "Backup restore test",
  "Endpoint hardening baseline",
  "Change ticket linkage",
  "Workstation screen lock",
  "Secrets rotation schedule",
  "Onboarding access approval",
  "Termination access revocation",
  "Cloud configuration drift review",
  "Logging coverage validation",
];

const statuses: Control["status"][] = [
  ...Array.from({ length: 73 }, () => "implemented" as const),
  ...Array.from({ length: 26 }, () => "in_progress" as const),
  ...Array.from({ length: 13 }, () => "needs_review" as const),
  ...Array.from({ length: 10 }, () => "failing" as const),
  ...Array.from({ length: 10 }, () => "not_started" as const),
];

export function buildControls(frameworks: Framework[], people: Person[]) {
  const rng = createRng("controls");
  const requirementPool = frameworks.flatMap((framework) =>
    framework.sections.flatMap((section) =>
      section.requirementCodes.map<FrameworkRequirement>((code) => ({
        framework: framework.key,
        sectionKey: section.key,
        code,
      })),
    ),
  );

  return Array.from({ length: 132 }, (_, index) => {
    const id = `CTL-${String(index + 4200).padStart(5, "0")}`;
    const mappings = rng.pickMany(requirementPool, rng.int(1, 3));
    const owner = people[index % people.length]!;
    const status = statuses[index]!;
    return buildBase<Control>(
      {
        id,
        kind: "control",
        title: `${titles[index % titles.length]} ${index + 1}`,
        description: "Define the operating procedure, assigned owner, and evidence requirements for this control.",
        implementationGuidance: "Operate this control weekly, review exceptions monthly, and escalate unowned gaps within one business day.",
        testProcedure: "Sample two periods of operation, verify evidence completeness, and confirm owner sign-off is recorded.",
        ownerId: owner.id,
        status,
        reviewCadence: index % 3 === 0 ? "Monthly" : "Quarterly",
        lastReviewed: `2026-${String((index % 5) + 1).padStart(2, "0")}-${String((index % 20) + 5).padStart(2, "0")}T12:00:00Z`,
        nextReview: `2026-${String((index % 6) + 6).padStart(2, "0")}-${String((index % 18) + 5).padStart(2, "0")}T12:00:00Z`,
        frameworkRequirements: mappings,
        evidenceIds: [],
        comments: [
          buildComment(
            makeId("cmt", index + 1),
            people[(index + 1) % people.length]!.id,
            "We should align this review with the next access attestation window.",
            12 + (index % 10),
          ),
        ],
      },
      people[0]!.id,
      [
        buildActivity(id, "control", owner.id, "Status reviewed", -18 - (index % 22), 400 + index),
        buildActivity(id, "control", owner.id, "Owner confirmed cadence", -8 - (index % 13), 540 + index),
      ],
      -170 + (index % 40),
    );
  });
}
