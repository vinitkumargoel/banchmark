// file: src/data/evidence.ts
import type { Evidence } from "../types";
import { createRng, randomDate, pick, randomInt, daysFromNow } from "./seed";
import { people } from "./people";
import { controls } from "./controls";

const rng = createRng(9999);
const types = ["screenshot", "configuration_export", "policy_doc", "log_sample", "attestation", "report", "ticket"] as const;
const now = new Date().toISOString();

const evidenceNames = [
  "AWS Security Group Screenshot - Production", "IAM Policy Configuration Export", "CloudTrail Log Sample - Q1 2026",
  "Access Review Attestation - Engineering", "Penetration Test Report - External 2025", "Jira Ticket: INC-2025-0421",
  "Firewall Ruleset Export - Production VPC", "Database Backup Verification Screenshot", "SOC 2 Type II Report 2025",
  "Employee Offboarding Checklist", "Vendor Security Review - AWS", "Encryption Key Rotation Log",
  "Vulnerability Scan Results - January", "Patch Compliance Report - Linux", "MFA Enrollment Screenshot",
  "Security Awareness Training Records", "Background Check Summary - New Hires Q1", "Data Classification Label Screenshot",
  "DPIA - Customer Analytics Pipeline", "Change Request: CR-2025-1124", "API Gateway Configuration Export",
  "WAF Rule Set Export", "Container Image Scan Results", "Secrets Rotation Confirmation",
  "Incident Response Test Log", "Business Continuity Test Results", "Annual Risk Assessment Report",
  "GDPR Article 30 Record", "PCI DSS SAQ-D 2025", "HIPAA Security Risk Assessment",
  "Vendor DPA - Stripe", "Vendor SOC 2 - Datadog", "Load Balancer Configuration Screenshot",
  "DNS Zone File Export", "SAML Configuration Test", "SIEM Alert Configuration",
  "Endpoint Compliance Dashboard", "CSV Export: Access Review Q4 2025", "Audit Log Review - Weekly",
  "Tabletop Exercise: Ransomware Scenario", "Policy Acknowledgment Report", "SSH Key Inventory",
  "MDM Enrollment Report", "GitHub Branch Protection Rules", "Network Segmentation Diagram",
];

function generateEvidence(): Evidence[] {
  const controlIds = controls.map((c) => c.id);
  const ownerIds = people.map((p) => p.id);

  return evidenceNames.map((name, i) => {
    const evType = pick([...types], rng);
    const isExpiring = i < 25;
    const nextDue = isExpiring
      ? daysFromNow(randomInt(1, 30, rng))
      : daysFromNow(randomInt(31, 180, rng));
    const collectedAt = randomDate(30, 365, rng);

    const rawStatus: Evidence["status"] = isExpiring ? "expiring_soon" : (pick(["current", "current", "expired"] as const, rng) as Evidence["status"]);
    const linkedCount = randomInt(1, 4, rng);
    const linked = new Set<string>();
    for (let j = 0; j < linkedCount; j++) {
      linked.add(pick(controlIds, rng));
    }

    return {
      id: `EVD-${String(i + 1).padStart(5, "0")}`,
      name,
      type: evType,
      status: rawStatus,
      controlIds: [...linked],
      collectedAt,
      nextDue,
      ownerId: pick(ownerIds, rng),
      source: pick(["AWS Console", "IdP Admin", "GitHub", "Jira", "SIEM", "MDM", "Internal Tool"], rng),
      description: `Evidence collected for ${name}`,
      activity: [],
      createdAt: now,
      updatedAt: now,
      createdBy: "P-00001",
    };
  });
}

export const evidence: Evidence[] = generateEvidence();