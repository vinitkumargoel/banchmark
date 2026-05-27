// file: src/data/generators/risks.ts
import type { Risk, MitigatingAction } from "@/types/risks";
import type { RiskStatus, RiskTreatment } from "@/types/enums";
import type { Control } from "@/types/controls";
import type { Vendor } from "@/types/vendors";
import type { Person } from "@/types/people";
import { code, isoDaysAgo, isoOffsetDays, pick, pickN, randInt, weighted, chance, type Rng } from "../seed";
import { activityEvent, commentId } from "../activity-util";

const TITLES = [
  "Inadequate logging on customer-data services", "Third-party SaaS without a signed DPA",
  "Delayed access revocation for offboarded employees", "Unencrypted backups in a secondary region",
  "Over-privileged IAM roles in production", "Missing MFA on legacy admin accounts",
  "Shadow IT SaaS adoption outside procurement", "Insufficient vendor security review cadence",
  "Single points of failure in the payments path", "Stale firewall rules permitting broad ingress",
  "Lack of segregation between prod and staging data", "Unpatched critical CVEs on internet-facing hosts",
  "Weak password reset flow vulnerable to takeover", "Incomplete asset inventory for cloud workloads",
  "No DLP controls on endpoint file transfers", "Customer PII retained beyond the stated policy",
  "Insider risk from broad database read access", "Untested disaster recovery runbooks",
  "Hard-coded secrets discovered in source control", "Gaps in security awareness training completion",
  "Insecure default configuration on managed services", "Lack of formal change approval for hotfixes",
  "Insufficient monitoring of privileged sessions", "Cross-tenant data exposure risk in shared cache",
  "Unreviewed third-party npm dependencies", "Inconsistent encryption key rotation",
  "Missing breach notification runbook for GDPR", "Lack of segregation of duties in financial systems",
  "Excessive data collection beyond purpose limitation", "Unmonitored service accounts with API keys",
  "Physical access to the server room not logged", "Vendor concentration risk on a single cloud",
  "Weak logging retention for audit evidence", "Phishing susceptibility among new hires",
  "Inadequate review of access logs for anomalies",
];
const CATEGORIES = ["Access management", "Vendor risk", "Data protection", "Infrastructure", "Application security", "Operational", "Compliance"];
const TREATMENT_W: ReadonlyArray<readonly [RiskTreatment, number]> = [["mitigate", 60], ["accept", 20], ["transfer", 10], ["avoid", 10]];
const STATUS_W: ReadonlyArray<readonly [RiskStatus, number]> = [["identified", 15], ["assessed", 25], ["mitigating", 35], ["accepted", 15], ["closed", 10]];

function residualOf(inherent: number, treatment: RiskTreatment, status: RiskStatus): number {
  if (status === "closed") return Math.max(1, Math.round(inherent * 0.2));
  if (treatment === "accept") return inherent;
  if (treatment === "avoid") return Math.max(1, Math.round(inherent * 0.3));
  if (status === "mitigating") return Math.max(1, Math.round(inherent * 0.55));
  return Math.max(1, Math.round(inherent * 0.8));
}

function actions(rng: Rng, treatment: RiskTreatment, people: Person[]): MitigatingAction[] {
  if (treatment !== "mitigate") return chance(rng, 0.3) ? buildActions(rng, 1, people) : [];
  return buildActions(rng, randInt(rng, 1, 3), people);
}
function buildActions(rng: Rng, n: number, people: Person[]): MitigatingAction[] {
  const verbs = ["Implement", "Document", "Automate", "Review", "Remediate", "Roll out"];
  const objs = ["alerting", "the runbook", "key rotation", "access scoping", "the control", "monitoring"];
  return Array.from({ length: n }, (_, i) => ({
    id: `rma-${Math.floor(rng() * 1e6)}-${i}`,
    title: `${pick(rng, verbs)} ${pick(rng, objs)}`,
    assigneeId: pick(rng, people).id,
    dueDate: isoOffsetDays(randInt(rng, -10, 70), rng),
    done: chance(rng, 0.35),
  }));
}

export function genRisks(rng: Rng, controls: Control[], vendors: Vendor[], people: Person[]): Risk[] {
  return TITLES.map((title, i) => {
    const likelihood = randInt(rng, 1, 5);
    const impact = randInt(rng, 1, 5);
    const inherent = likelihood * impact;
    const treatment = weighted(rng, TREATMENT_W);
    const status = weighted(rng, STATUS_W);
    const owner = pick(rng, people);
    const id = `risk-${i + 1}`;
    const codeStr = code("RSK", i + 1, 3);
    const createdAt = isoDaysAgo(randInt(rng, 30, 300), rng);
    const linkVendor = chance(rng, 0.3) && vendors.length > 0;
    return {
      id,
      code: codeStr,
      title,
      description: `${title}. Identified during routine assessment and tracked through to treatment.`,
      ownerId: owner.id,
      category: pick(rng, CATEGORIES),
      likelihood,
      impact,
      inherentScore: inherent,
      residualScore: residualOf(inherent, treatment, status),
      treatment,
      treatmentPlan:
        treatment === "mitigate"
          ? "Apply compensating controls and verify operating effectiveness at the next review."
          : treatment === "transfer"
            ? "Transfer residual exposure via contractual and insurance mechanisms."
            : treatment === "avoid"
              ? "Discontinue the activity that gives rise to the exposure."
              : "Accept the residual risk with documented sign-off.",
      status,
      linkedControlIds: pickN(rng, controls, randInt(rng, 1, 3)).map((c) => c.id),
      ...(linkVendor ? { linkedVendorId: pick(rng, vendors).id } : {}),
      mitigatingActions: actions(rng, treatment, people),
      nextReview: isoOffsetDays(randInt(rng, 5, 120), rng),
      comments: chance(rng, 0.3)
        ? [{ id: commentId(), authorId: owner.id, body: "Owner confirmed treatment plan is on track.", mentions: [], createdAt: isoDaysAgo(randInt(rng, 1, 20), rng) }]
        : [],
      ...(treatment === "transfer" ? { transferProvider: "Coalition Cyber Insurance" } : {}),
      ...(treatment === "accept" ? { acceptanceRationale: "Cost of mitigation exceeds expected loss; accepted by CISO." } : {}),
      ...(treatment === "avoid" ? { avoidancePlan: "Sunset the affected workflow by next quarter." } : {}),
      createdAt,
      updatedAt: isoDaysAgo(randInt(rng, 1, 25), rng),
      createdBy: owner.id,
      activity: [activityEvent("created", owner.id, createdAt, `opened ${codeStr}`, "risk", id, codeStr)],
    };
  });
}
