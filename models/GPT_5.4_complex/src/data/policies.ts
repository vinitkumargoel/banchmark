import { buildActivity, buildBase, makeId } from "@/data/shared";
import type { Person, Policy } from "@/types/domain";

const titles = [
  "Information Security Policy", "Acceptable Use Policy", "Access Control Policy", "Incident Response Policy",
  "Vendor Management Policy", "Data Retention Policy", "BYOD Policy", "Encryption Policy", "Vulnerability Management Policy",
  "Change Management Policy", "Secure Development Policy", "Business Continuity Policy", "Disaster Recovery Policy",
  "Privacy Policy", "Asset Management Policy", "Logging and Monitoring Policy", "Risk Management Policy", "Endpoint Security Policy",
];

export function buildPolicies(people: Person[]) {
  return titles.map<Policy>((title, index) => {
    const owner = people[(index + 1) % people.length]!;
    return buildBase(
      {
        id: makeId("pol", index + 1),
        kind: "policy",
        title,
        category: ["Security", "Operations", "Privacy", "Engineering"][index % 4]!,
        ownerId: owner.id,
        versions: Array.from({ length: 2 + (index % 3) }, (_, versionIndex) => ({
          id: makeId("pov", index * 4 + versionIndex + 1),
          version: `v${1 + versionIndex}.0`,
          state: (["draft", "in_review", "approved", "published", "retired"] as const)[(versionIndex + index) % 5]!,
          effectiveDate: `2025-${String((versionIndex % 9) + 1).padStart(2, "0")}-08T12:00:00Z`,
          notes: `Revision ${versionIndex + 1} clarifies owner responsibilities and evidence retention.`,
          content: [
            `${title}`,
            "",
            "Purpose",
            "Define the control expectations, assigned approvers, and exception workflow.",
            "",
            "Scope",
            "Applies to employees, contractors, and systems handling customer or regulated data.",
            "",
            "Requirements",
            "Owners review quarterly, exceptions are approved in writing, and evidence is retained for one year.",
          ].join("\n"),
        })),
        approvers: Array.from({ length: 3 }, (_, approverIndex) => ({
          id: makeId("apr", index * 3 + approverIndex + 1),
          personId: people[(index + approverIndex + 3) % people.length]!.id,
          status: (["approved", "pending", "rejected"] as const)[approverIndex % 3]!,
        })),
      },
      people[0]!.id,
      [buildActivity(makeId("pol", index + 1), "policy", owner.id, "Policy version reviewed", -10 - index, 2100 + index)],
      -250 + index * 3,
    );
  });
}
