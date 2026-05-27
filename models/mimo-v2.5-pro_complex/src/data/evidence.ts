import type { Evidence, EvidenceStatus } from "../types";

const types: Evidence["type"][] = ["screenshot", "configuration", "policy_doc", "log_sample", "attestation", "report", "ticket"];
const sources = ["AWS Console", "GitHub", "Okta Admin", "Datadog", "Jira", "Confluence", "Manual Upload", "API Export", "Slack", "Google Workspace"];

function pick<T>(arr: T[], seed: number): T {
  return arr[seed % arr.length]!;
}

function generateEvidence(controlIds: string[]): Evidence[] {
  const evidence: Evidence[] = [];
  const totalEvidence = 225;

  for (let i = 1; i <= totalEvidence; i++) {
    const seed = i * 11 + 7;
    const linkedControlCount = (seed % 4) + 1;
    const linkedControls: string[] = [];
    for (let j = 0; j < linkedControlCount; j++) {
      const ctrlIdx = (seed + j * 17) % controlIds.length;
      const ctrlId = controlIds[ctrlIdx]!;
      if (!linkedControls.includes(ctrlId)) {
        linkedControls.push(ctrlId);
      }
    }

    // ~25 items expiring within 30 days
    let status: EvidenceStatus;
    let daysUntilDue: number;
    if (i <= 15) {
      status = "expiring_soon";
      daysUntilDue = (seed % 28) + 2;
    } else if (i <= 25) {
      status = "expired";
      daysUntilDue = -(seed % 30) - 1;
    } else if (i <= 30) {
      status = "missing";
      daysUntilDue = 0;
    } else {
      status = "current";
      daysUntilDue = (seed % 90) + 31;
    }

    const lastCollected = new Date(Date.now() - ((seed % 60) + 1) * 86400000).toISOString();
    const nextDue = new Date(Date.now() + daysUntilDue * 86400000).toISOString();
    const createdAt = new Date(Date.now() - ((seed % 200) + 60) * 86400000).toISOString();
    const ownerIdx = seed % 11;

    const names: Record<Evidence["type"], string[]> = {
      screenshot: ["AWS IAM console screenshot", "S3 bucket policy screenshot", "CloudTrail configuration", "VPC security groups", "KMS key rotation settings"],
      configuration: ["Terraform IAM module", "Kubernetes RBAC config", "Docker security scan results", "AWS Config rules export", "Okta MFA policy export"],
      policy_doc: ["Information Security Policy", "Access Control Policy", "Data Classification Policy", "Incident Response Plan", "Business Continuity Plan"],
      log_sample: ["CloudTrail access logs", "Application audit logs", "Database query logs", "Network flow logs", "Authentication logs"],
      attestation: ["Annual security training attestation", "Background check confirmation", "NDA signed acknowledgment", "Code of conduct acknowledgment", "Data handling agreement"],
      report: ["Quarterly vulnerability scan", "Annual penetration test", "SOC 2 readiness assessment", "Risk assessment report", "Compliance gap analysis"],
      ticket: ["Access revocation ticket", "Vulnerability remediation", "Policy exception request", "Incident response ticket", "Change management approval"],
    };

    const type = pick(types, seed);
    const nameList = names[type];
    const name = pick(nameList, seed) + ` #${i}`;

    evidence.push({
      id: `EVD-${String(i).padStart(5, "0")}`,
      name,
      type,
      controlIds: linkedControls,
      status,
      lastCollected,
      nextDue,
      ownerId: `p${String(ownerIdx + 1).padStart(2, "0")}`,
      source: pick(sources, seed),
      createdAt,
      updatedAt: lastCollected,
      createdBy: `p${String(ownerIdx + 1).padStart(2, "0")}`,
      activity: [],
    });
  }

  return evidence;
}

export function createEvidence(controlIds: string[]): Evidence[] {
  return generateEvidence(controlIds);
}
