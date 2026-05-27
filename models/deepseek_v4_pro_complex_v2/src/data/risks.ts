// file: src/data/risks.ts
import type { Risk } from "../types";
import { createRng, randomDate, pick, randomInt } from "./seed";
import { people } from "./people";
import { controls } from "./controls";

const rng = createRng(7777);
const now = new Date().toISOString();
const statuses = ["identified", "assessed", "mitigating", "accepted", "closed"] as const;
const treatments = ["mitigate", "accept", "transfer", "avoid"] as const;

const riskTemplates = [
  "Inadequate logging on customer-data services",
  "Third-party SaaS without DPA in place",
  "Delayed access-revocation on offboarded employees",
  "No encryption at rest for audit log storage",
  "Single region deployment — no DR failover capability",
  "Privileged access not time-bound for contractors",
  "API keys exposed in client-side code",
  "Unpatched critical vulnerability in base container images",
  "No MFA on vendor admin consoles",
  "Missing breach notification process for GDPR",
  "Shared credentials used for database administration",
  "Data retention policy not enforced — PII held indefinitely",
  "Developer access to production databases",
  "No DLP for email exfiltration of sensitive data",
  "Incomplete asset inventory — 15% of endpoints unmanaged",
  "Vendor tiering not updated in 12 months",
  "Control testing cadence slipping — 8 controls overdue",
  "SOC 2 CC6 controls not tested for 2 quarters",
  "ISO 27001 Annex A.12 controls missing evidence",
  "Shadow IT: unapproved SaaS tools with customer data access",
  "Physical access logs not reviewed quarterly",
  "Backup restoration not tested in 9 months",
  "Firewall rule review overdue by 60 days",
  "Weak password policy on legacy internal tool",
  "Missing incident response runbook for ransomware",
  "DSAR response process not tested end-to-end",
  "No SBOM for production applications",
  "PCI DSS SAQ not completed for current assessment period",
  "ePHI data stored in non-encrypted S3 bucket",
  "Cross-account IAM roles with excessive permissions",
  "No secrets rotation policy for service accounts",
  "Observability gaps — 3 microservices missing metrics",
  "Change management bypassed for hotfix deployments",
  "Vendor critical tier review 45 days overdue",
  "AI/ML pipeline ingesting unvalidated third-party data",
];

function generateRisks(): Risk[] {
  const controlIds = controls.map((c) => c.id);
  const ownerIds = people.map((p) => p.id);

  return riskTemplates.map((title, i) => {
    const likelihood = randomInt(1, 5, rng);
    const impact = randomInt(1, 5, rng);
    const inherent = likelihood * impact;
    const residual = Math.max(1, inherent - randomInt(1, 3, rng));
    const status = pick([...statuses], rng);
    const treatmentType = pick([...treatments], rng);
    const linkedCount = randomInt(1, 3, rng);
    const linked = new Set<string>();
    for (let j = 0; j < linkedCount; j++) linked.add(pick(controlIds, rng));

    return {
      id: `RSK-${String(i + 1).padStart(5, "0")}`,
      title,
      description: `Risk identified through ${pick(["internal audit", "automated scan", "vendor review", "penetration test", "control testing"], rng)}.`,
      status,
      ownerId: pick(ownerIds, rng),
      likelihood,
      impact,
      inherentScore: inherent,
      residualScore: residual,
      treatment: {
        type: treatmentType,
        justification: `${treatmentType === "mitigate" ? "Implement compensating controls and reduce residual risk" : treatmentType === "accept" ? "Risk within organizational appetite" : treatmentType === "transfer" ? "Transfer risk via cyber insurance" : "Cease activity to eliminate risk"}.`,
        actions: [
          {
            id: `RACT-${String(i + 1).padStart(3, "0")}-1`,
            description: `Implement control improvement for ${title}`,
            assigneeId: pick(ownerIds, rng),
            dueDate: randomDate(7, 90, rng),
            completed: Math.random() > 0.6,
          },
        ],
      },
      linkedControlIds: [...linked],
      frameworkKey: pick(["soc2", "iso27001", "hipaa", "gdpr", "pci_dss", null], rng),
      nextReview: randomDate(7, 90, rng),
      activity: [],
      comments: [],
      createdAt: randomDate(30, 365, rng),
      updatedAt: now,
      createdBy: "P-00001",
    };
  });
}

export const risks: Risk[] = generateRisks();