/* file: src/data/risks.ts */

import type { Risk, RiskTreatment } from '../types/index.ts';
import { controls } from './controls.ts';
import { people } from './people.ts';

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}
const rand = seededRandom(77);

const riskData: { title: string; description: string; likelihood: number; impact: number }[] = [
  { title: 'Inadequate logging on customer-data services', description: 'Critical services handling PII lack sufficient audit logging to detect unauthorized access.', likelihood: 4, impact: 5 },
  { title: 'Third-party SaaS without DPA in place', description: 'Several SaaS vendors processing customer data lack signed Data Processing Agreements.', likelihood: 3, impact: 4 },
  { title: 'Delayed access-revocation on offboarded employees', description: 'Access revocation for terminated employees averages 5 days, exceeding 24-hour SLA.', likelihood: 4, impact: 3 },
  { title: 'Unpatched critical vulnerabilities in production', description: 'Average time-to-patch for critical CVEs is 14 days, exceeding 7-day SLA.', likelihood: 3, impact: 5 },
  { title: 'Single-region deployment without DR failover', description: 'Primary production is deployed to us-east-1 only with no cross-region failover.', likelihood: 2, impact: 5 },
  { title: 'Missing encryption at rest for backup storage', description: 'Database backups stored in S3 are not encrypted with customer-managed keys.', likelihood: 3, impact: 4 },
  { title: 'Insufficient network segmentation between environments', description: 'Production and staging share network segments, increasing blast radius.', likelihood: 4, impact: 3 },
  { title: 'No formal vendor risk assessment program', description: 'Vendor onboarding lacks standardized security questionnaire and risk tiering.', likelihood: 5, impact: 3 },
  { title: 'Weak password policy enforcement across tools', description: 'Several internal tools do not enforce MFA or minimum password complexity.', likelihood: 4, impact: 3 },
  { title: 'SOC 2 evidence collection is largely manual', description: 'Evidence collection relies on spreadsheets and manual screenshots, error-prone.', likelihood: 3, impact: 3 },
  { title: 'No incident response tabletop exercise conducted', description: 'IR plan exists but has never been tested through simulation exercises.', likelihood: 3, impact: 4 },
  { title: 'Data retention policy not enforced technically', description: 'Data retention schedules exist but are not enforced by automated deletion processes.', likelihood: 3, impact: 3 },
  { title: 'API rate limiting insufficient for DoS protection', description: 'Public APIs lack adequate rate limiting to prevent resource exhaustion.', likelihood: 3, impact: 3 },
  { title: 'Sensitive credentials in CI/CD pipeline logs', description: 'API keys and secrets occasionally appear in build logs and are not auto-redacted.', likelihood: 4, impact: 4 },
  { title: 'No encryption key rotation schedule', description: 'Encryption keys for data-at-rest have no automated rotation schedule.', likelihood: 2, impact: 4 },
  { title: 'Excessive permissions in service accounts', description: 'Several service accounts have broader IAM permissions than their function requires.', likelihood: 4, impact: 3 },
  { title: 'Dependency on single cloud provider', description: 'No multi-cloud strategy creates concentration risk and vendor lock-in.', likelihood: 2, impact: 3 },
  { title: 'Incomplete GDPR data mapping', description: 'Data flow mapping for GDPR compliance is incomplete for 30% of processing activities.', likelihood: 3, impact: 3 },
  { title: 'No automated secrets rotation for database credentials', description: 'Database passwords are rotated manually on an ad-hoc basis.', likelihood: 3, impact: 4 },
  { title: 'Third-party CDN has no SLA for uptime', description: 'Content delivery provider has no contractual uptime guarantee or penalty clause.', likelihood: 3, impact: 2 },
  { title: 'SOC 2 audit window overlaps with major product launch', description: 'Q3 audit fieldwork coincides with planned platform migration.', likelihood: 3, impact: 3 },
  { title: 'No business continuity plan for engineering team', description: 'BCP exists for infrastructure but not for people and process continuity.', likelihood: 2, impact: 4 },
  { title: 'Insufficient monitoring of privileged sessions', description: 'Privileged access is not recorded or reviewed on a regular cadence.', likelihood: 4, impact: 4 },
  { title: 'Data residency requirements not fully implemented', description: 'EU customer data may be processed in US regions despite GDPR data locality requirements.', likelihood: 3, impact: 4 },
  { title: 'Vulnerability scanner coverage gaps for container images', description: 'Container images in development registries are not scanned before promotion.', likelihood: 4, impact: 3 },
  { title: 'No formal change advisory board process', description: 'Production changes are reviewed by engineering leads but lack formal CAB approval.', likelihood: 3, impact: 2 },
  { title: 'Incomplete business impact analysis for critical services', description: 'BIA has not been updated since the last major architecture change.', likelihood: 2, impact: 3 },
  { title: 'API keys committed to public repositories', description: 'GitHub scanning has detected 2 instances of API keys in public repos this quarter.', likelihood: 3, impact: 4 },
  { title: 'No annual penetration test requirement', description: 'Penetration testing is conducted but not on a regular annual schedule.', likelihood: 3, impact: 3 },
  { title: 'Excessive cross-origin resource sharing policies', description: 'CORS policies on production APIs are more permissive than necessary.', likelihood: 3, impact: 2 },
  { title: 'Employee security training completion below 80%', description: 'Security awareness training completion rate is 72%, below the 95% target.', likelihood: 4, impact: 2 },
  { title: 'No data loss prevention for outbound traffic', description: 'No DLP controls are in place for outbound network traffic containing sensitive data.', likelihood: 3, impact: 4 },
  { title: 'Subprocessor list not reviewed in 18 months', description: 'List of subprocessors used by vendors has not been reviewed since initial onboarding.', likelihood: 2, impact: 3 },
  { title: 'Authentication audit trail retention is only 30 days', description: 'Auth logs are retained for 30 days, below the 90-day SOC 2 requirement.', likelihood: 3, impact: 3 },
  { title: 'No formal vulnerability disclosure program', description: 'No public channel for security researchers to report vulnerabilities exists.', likelihood: 2, impact: 2 },
];

const treatments: RiskTreatment[] = ['mitigate', 'accept', 'transfer', 'avoid'];
const statuses = ['identified', 'assessed', 'mitigating', 'accepted', 'closed'];

export const risks: Risk[] = riskData.map((rd, i) => {
  const treatment = treatments[Math.floor(rand() * treatments.length)]!;
  const status = statuses[Math.floor(rand() * statuses.length)]!;
  const linkedControlIds: string[] = [];
  const numLinked = Math.floor(rand() * 4) + 1;
  for (let c = 0; c < numLinked; c++) {
    const ctrl = controls[Math.floor(rand() * controls.length)];
    if (ctrl && !linkedControlIds.includes(ctrl.id)) linkedControlIds.push(ctrl.id);
  }
  const isMitigate = treatment === 'mitigate';
  return {
    id: `RSK-${String(i + 1).padStart(4, '0')}`,
    title: rd.title,
    description: rd.description,
    ownerId: people[Math.floor(rand() * people.length)]!.id,
    likelihood: rd.likelihood as 1|2|3|4|5,
    impact: rd.impact as 1|2|3|4|5,
    inherentScore: rd.likelihood * rd.impact,
    residualScore: Math.max(1, rd.likelihood * rd.impact - Math.floor(rand() * 6)),
    treatment,
    status: status as Risk['status'],
    ...(isMitigate ? { treatmentPlan: `Implement controls to reduce ${rd.title.toLowerCase()}.` } : {}),
    mitigatingActions: isMitigate ? [{
      id: `ACT-${i}-1`, description: `Action plan for ${rd.title}`, assigneeId: people[Math.floor(rand() * people.length)]!.id,
      dueDate: new Date(Date.now() + rand() * 90 * 86400000).toISOString(), completed: rand() > 0.6,
    }] : [],
    linkedControlIds,
    frameworkKey: ['soc2', 'iso27001', 'hipaa', 'gdpr', 'pci_dss'][Math.floor(rand() * 5)] as Risk['frameworkKey'],
    nextReview: new Date(Date.now() + rand() * 90 * 86400000).toISOString(),
    createdAt: new Date(Date.now() - rand() * 200 * 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
    activity: [],
  };
});