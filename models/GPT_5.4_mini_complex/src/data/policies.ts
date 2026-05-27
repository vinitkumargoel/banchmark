import type { Policy } from "@/types";
import { dateForIndex, makeId } from "./shared";
import { people } from "./people";

const titles = [
  "Information Security Policy",
  "Acceptable Use Policy",
  "Access Control Policy",
  "Incident Response Policy",
  "Vendor Management Policy",
  "Data Retention Policy",
  "BYOD Policy",
  "Encryption Policy",
  "Vulnerability Management Policy",
  "Password Standard",
  "Change Management Policy",
  "Secure Development Policy",
  "Business Continuity Policy",
  "Privacy Policy",
  "Logging and Monitoring Policy",
  "Asset Management Policy",
  "Remote Access Policy",
  "Disaster Recovery Policy",
];

const categories = ["Governance", "Access", "Operations", "Privacy", "Engineering", "Security"];

export function buildPolicies(): Record<string, Policy> {
  const personIds = Object.keys(people);
  return Object.fromEntries(
    titles.map((title, index) => {
      const versionCount = 2 + (index % 3);
      const versions = Array.from({ length: versionCount }, (_, versionIndex) => ({
        id: `${makeId("POL", index)}-v${versionIndex + 1}`,
        label: `v${versionIndex + 1}`,
        note: versionIndex === 0 ? "Initial draft issued" : versionIndex === 1 ? "Aligned with audit feedback" : "Refined for operational clarity",
        body: [
          `Policy: ${title}`,
          `Owner: ${personIds[(index + 2) % personIds.length]!}`,
          `Version ${versionIndex + 1} requires documented review and approval.`,
          `Controls: review cadence, evidence retention, and exception handling.`,
        ].join("\n"),
        createdAt: dateForIndex(-90 + index * 2 + versionIndex),
      }));
      const approvers = personIds.slice(index % 5, index % 5 + 3).map((personId, approverIndex) => ({
        id: `${makeId("POL", index)}-apr-${approverIndex + 1}`,
        personId,
        status: (["pending", "approved", "rejected"] as const)[(index + approverIndex) % 3]!,
      }));
      const createdAt = dateForIndex(-120 + index * 3);
      return [
        makeId("POL", index),
        {
          id: makeId("POL", index),
          createdAt,
          updatedAt: createdAt,
          createdBy: personIds[index % personIds.length]!,
          activity: [],
          title,
          category: categories[index % categories.length]!,
          ownerId: personIds[(index + 1) % personIds.length]!,
          state: (["draft", "in_review", "approved", "published", "retired"] as const)[index % 5]!,
          versions,
          approvers,
        },
      ];
    }),
  );
}

export const policies = buildPolicies();
