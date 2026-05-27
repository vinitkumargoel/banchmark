import type { Policy, PolicyState } from "../types";

const policyNames = [
  { name: "Information Security Policy", category: "Security" },
  { name: "Acceptable Use Policy", category: "Security" },
  { name: "Access Control Policy", category: "Security" },
  { name: "Incident Response Policy", category: "Operations" },
  { name: "Vendor Management Policy", category: "Operations" },
  { name: "Data Retention Policy", category: "Compliance" },
  { name: "BYOD Policy", category: "Security" },
  { name: "Encryption Policy", category: "Security" },
  { name: "Vulnerability Management Policy", category: "Security" },
  { name: "Business Continuity Policy", category: "Operations" },
  { name: "Data Classification Policy", category: "Compliance" },
  { name: "Remote Work Policy", category: "HR" },
  { name: "Password Policy", category: "Security" },
  { name: "Change Management Policy", category: "Operations" },
  { name: "Data Privacy Policy", category: "Compliance" },
  { name: "Physical Security Policy", category: "Security" },
  { name: "Backup and Recovery Policy", category: "Operations" },
  { name: "Third-Party Risk Policy", category: "Compliance" },
];

const states: PolicyState[] = ["draft", "in_review", "approved", "published", "retired"];
const ownerIds = ["p01", "p02", "p06", "p08", "p12", "p15"];

function generateVersions(seed: number) {
  const count = (seed % 3) + 2;
  return Array.from({ length: count }, (_, i) => ({
    id: `pv-${seed}-${i}`,
    version: `${i + 1}.0`,
    content: `Version ${i + 1} content for this policy. Includes updates to controls, responsibilities, and procedures.`,
    publishedAt: new Date(Date.now() - ((count - i) * 90 * 86400000)).toISOString(),
    publishedBy: ownerIds[seed % ownerIds.length]!,
    notes: i === 0 ? "Initial version" : `Updated to reflect changes in requirements and organizational structure.`,
  }));
}

export function createPolicies(): Policy[] {
  return policyNames.map((p, i) => {
    const seed = i * 11 + 3;
    const state = states[seed % states.length]!;
    const ownerId = ownerIds[seed % ownerIds.length]!;
    const createdAt = new Date(Date.now() - ((seed % 300) + 60) * 86400000).toISOString();

    return {
      id: `POL-${String(i + 1).padStart(5, "0")}`,
      name: p.name,
      category: p.category,
      state,
      ownerId,
      versions: generateVersions(seed),
      approvals: [
        { personId: "p01", status: "approved" as const, date: new Date(Date.now() - 30 * 86400000).toISOString(), comment: "Approved after review" },
        { personId: "p06", status: state === "published" ? ("approved" as const) : ("pending" as const), date: state === "published" ? new Date(Date.now() - 25 * 86400000).toISOString() : null, comment: "" },
      ],
      createdAt,
      updatedAt: createdAt,
      activity: [],
    };
  });
}
