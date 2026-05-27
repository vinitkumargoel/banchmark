import type { Risk, RiskStatus } from "../types";

const riskTitles = [
  "Inadequate logging on customer-data services",
  "Third-party SaaS without DPA in place",
  "Delayed access-revocation on offboarded employees",
  "Unencrypted data at rest in staging environment",
  "Missing MFA for production database access",
  "Vendor lock-in for critical authentication service",
  "Insufficient backup frequency for payment data",
  "Shadow IT usage in marketing department",
  "Lack of network segmentation in cloud environment",
  "Expired TLS certificates on internal services",
  "No formal disaster recovery testing in 12 months",
  "Excessive privileged access in production",
  "Third-party code dependencies with known CVEs",
  "Insufficient audit logging for compliance",
  "Missing data retention policy enforcement",
  "Weak password policy for service accounts",
  "No formal vendor risk assessment program",
  "Incomplete asset inventory for cloud resources",
  "Missing security headers on public endpoints",
  "Inadequate incident response time SLAs",
  "Unmonitored API rate limiting",
  "Gaps in employee security awareness training",
  "No formal change management process for infrastructure",
  "Missing encryption for data in transit internally",
  "Insufficient access reviews for SaaS tools",
  "Incomplete BCP documentation",
  "No formal vulnerability disclosure process",
  "Missing DLP controls for email",
  "Lack of centralized secret management",
  "No penetration testing in last 12 months",
  "Insufficient logging of admin actions",
  "Missing data classification labels",
  "Inadequate third-party penetration test scope",
  "No formal code review policy",
  "Missing security requirements in SDLC",
];

const statuses: RiskStatus[] = ["identified", "assessed", "mitigating", "accepted", "closed"];
const treatments: Risk["treatment"][] = ["mitigate", "accept", "transfer", "avoid"];
const ownerIds = ["p01", "p02", "p05", "p07", "p08", "p13", "p15"];

export function createRisks(controlIds: string[]): Risk[] {
  return riskTitles.map((title, i) => {
    const seed = i * 7 + 3;
    const likelihood = (seed % 5) + 1;
    const impact = ((seed * 3) % 5) + 1;
    const inherentScore = likelihood * impact;
    const residualScore = Math.max(1, inherentScore - ((seed % 4) + 1));
    const status = statuses[seed % statuses.length]!;
    const treatment = status === "identified" ? null : treatments[seed % treatments.length]!;
    const ownerId = ownerIds[seed % ownerIds.length]!;

    const linkedCount = (seed % 3) + 1;
    const linkedControls: string[] = [];
    for (let j = 0; j < linkedCount; j++) {
      const idx = (seed + j * 13) % controlIds.length;
      const ctrlId = controlIds[idx]!;
      if (!linkedControls.includes(ctrlId)) {
        linkedControls.push(ctrlId);
      }
    }

    const mitigatingActions = treatment === "mitigate"
      ? [
          {
            id: `ra-${i}-1`,
            description: `Implement controls for ${title.toLowerCase()}`,
            assigneeId: ownerId,
            dueDate: new Date(Date.now() + ((seed % 90) + 30) * 86400000).toISOString(),
            status: "in_progress" as const,
          },
          {
            id: `ra-${i}-2`,
            description: `Review and validate mitigation effectiveness`,
            assigneeId: ownerIds[(seed + 1) % ownerIds.length]!,
            dueDate: new Date(Date.now() + ((seed % 120) + 60) * 86400000).toISOString(),
            status: "todo" as const,
          },
        ]
      : [];

    const createdAt = new Date(Date.now() - ((seed % 180) + 30) * 86400000).toISOString();
    const nextReview = new Date(Date.now() + ((seed % 90) + 15) * 86400000).toISOString();

    return {
      id: `RSK-${String(i + 1).padStart(5, "0")}`,
      title,
      description: `Risk assessment: ${title}. This risk was identified during routine security review and requires attention.`,
      status,
      ownerId,
      likelihood,
      impact,
      inherentScore,
      residualScore,
      treatment,
      treatmentPlan: treatment === "mitigate" ? `Mitigation plan for ${title.toLowerCase()}` : "",
      mitigatingActions,
      linkedControlIds: linkedControls,
      frameworkKeys: ["soc2"],
      nextReview,
      createdAt,
      updatedAt: createdAt,
      createdBy: ownerId,
      activity: [],
    };
  });
}
