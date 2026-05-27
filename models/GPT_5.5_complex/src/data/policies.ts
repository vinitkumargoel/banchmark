import type { Policy, PolicyState } from "../types/domain";
import { baseEntity, id, iso, pick } from "./helpers";

const titles = [
  "Information Security Policy", "Acceptable Use Policy", "Access Control Policy",
  "Incident Response Policy", "Vendor Management Policy", "Data Retention Policy",
  "BYOD Policy", "Encryption Policy", "Vulnerability Management Policy",
  "Business Continuity Policy", "Privacy Policy", "Secure Development Policy",
  "Logging and Monitoring Policy", "Change Management Policy", "Asset Management Policy",
  "Backup Policy", "Data Classification Policy", "Remote Work Policy",
] as const;
const states: PolicyState[] = ["draft", "in_review", "approved", "published", "retired"];

export const policiesData: Policy[] = titles.map((title, index) => ({
  ...baseEntity(id("POL", index + 1, 3), pick(["PER-001", "PER-005", "PER-008"], index), -300 + index),
  title,
  category: pick(["Security", "Privacy", "Operations", "People"], index),
  state: pick(states, index),
  ownerId: pick(["PER-001", "PER-005", "PER-008", "PER-010"], index),
  approvers: ["PER-001", "PER-005", "PER-011"].map((personId, offset) => ({ personId, approved: (index + offset) % 2 === 0 })),
  versions: Array.from({ length: 2 + (index % 3) }, (_, versionIndex) => ({
    id: id("PV", index * 5 + versionIndex + 1, 4),
    version: `${versionIndex + 1}.0`,
    createdAt: iso(-220 + versionIndex * 60 + index),
    notes: `Updated ${title.toLowerCase()} control language and ownership.`,
    content: [
      `${title} applies to employees, contractors, and production systems.`,
      `Owners must review exceptions and document approvals within HelixGRC.`,
      versionIndex % 2 === 0 ? "Evidence must be refreshed quarterly." : "Evidence must be refreshed monthly for critical systems.",
      "Violations are escalated through Security and Legal review.",
    ].join("\n"),
  })),
}));
