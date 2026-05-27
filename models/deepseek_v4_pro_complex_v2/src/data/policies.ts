// file: src/data/policies.ts
import type { Policy } from "../types";
import { createRng, randomDate, pick, randomInt } from "./seed";
import { people } from "./people";

const rng = createRng(22222);
const now = new Date().toISOString();

const policyTemplates = [
  { name: "Information Security Policy", category: "Security" },
  { name: "Acceptable Use Policy", category: "Security" },
  { name: "Access Control Policy", category: "Security" },
  { name: "Incident Response Plan", category: "Security" },
  { name: "Vendor Management Policy", category: "Security" },
  { name: "Data Retention Policy", category: "Privacy" },
  { name: "BYOD Policy", category: "IT" },
  { name: "Encryption Policy", category: "Security" },
  { name: "Vulnerability Management Policy", category: "Security" },
  { name: "Business Continuity Plan", category: "Security" },
  { name: "Remote Work Policy", category: "IT" },
  { name: "GDPR Data Protection Policy", category: "Privacy" },
  { name: "PCI DSS Compliance Policy", category: "Compliance" },
  { name: "Software Development Lifecycle Policy", category: "Engineering" },
  { name: "Change Management Policy", category: "IT" },
  { name: "Asset Management Policy", category: "IT" },
  { name: "Network Security Policy", category: "Security" },
  { name: "Third-Party Risk Management Policy", category: "Security" },
];

const states = ["draft", "in_review", "approved", "published", "retired"] as const;

function generatePolicies(): Policy[] {
  const ownerIds = people.map((p) => p.id);
  const approverIds = people.filter((p) => ["P-00002", "P-00006", "P-00013", "P-00014"].includes(p.id)).map((p) => p.id);

  return policyTemplates.map((pt, i) => {
    const versionCount = randomInt(2, 4, rng);
    const versions = Array.from({ length: versionCount }, (_, v) => ({
      version: v + 1,
      date: randomDate(30 * (versionCount - v), 60 * (versionCount - v) + 30, rng),
      authorId: pick(ownerIds, rng),
      content: `# ${pt.name} v${v + 1}\n\nThis is ${pt.name} version ${v + 1} content.\n\nSections:\n- Purpose\n- Scope\n- Policy\n- Responsibilities\n- Enforcement\n- Review Cycle`,
      notes: `Version ${v + 1}: ${v === 0 ? "Initial draft" : `Updated to reflect ${pick(["new regulations", "organizational changes", "audit findings", "annual review"], rng)}`}`,
    }));

    return {
      id: `POL-${String(i + 1).padStart(5, "0")}`,
      name: pt.name,
      category: pt.category,
      status: pick([...states], rng),
      ownerId: pick(ownerIds, rng),
      versions,
      approvers: approverIds.map((pid) => ({
        personId: pid,
        status: pick(["pending", "approved", "approved", "rejected"] as const, rng),
        date: randomDate(7, 60, rng),
      })),
      activity: [],
      createdAt: randomDate(30, 365, rng),
      updatedAt: now,
      createdBy: "P-00001",
    };
  });
}

export const policies: Policy[] = generatePolicies();