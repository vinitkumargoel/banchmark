import { createRng, pickMany, dateShift } from './seed';
import controls from './controls';
import type { FrameworkKey, Risk, RiskStatus } from '@/types/domain';

const rng = createRng(128);
const statuses: RiskStatus[] = ['identified', 'assessed', 'mitigating', 'accepted', 'closed'];
const frameworks: FrameworkKey[] = ['soc2', 'iso27001', 'hipaa', 'gdpr', 'pci_dss'];
const treatments: Risk['treatmentType'][] = ['Mitigate', 'Accept', 'Transfer', 'Avoid'];

function personId(seed: number): string {
  return `person-${String(seed).padStart(2, '0')}`;
}

const titles = [
  'Inadequate logging on customer-data services',
  'Third-party SaaS without DPA in place',
  'Delayed access-revocation on offboarded employees',
  'Weak MFA enforcement on legacy service accounts',
  'Untested backup restoration path',
  'Policy exceptions not tracked',
  'Incident notifications delayed',
  'Unencrypted archive storage',
  'Misconfigured firewall rule allows lateral movement',
  'Data retention window too broad',
  'Insufficient patching evidence for workstation fleet',
  'Cloud credential sprawl across teams',
  'Vendor risk review cadence missed',
  'Unauthorized third-party API key usage',
  'PII handling exception in support workflow',
  'Ransomware tabletop exercise overdue',
  'Unmonitored S3 public bucket policy',
  'Inconsistent vulnerability triage SLAs',
  'Unclear approval path for admin grants',
  'Escalation matrix not followed in one region',
  'Evidence collection lag for SOC 2 CC6',
  'Missing data residency matrix for transfers',
  'Retention of legacy logs exceeded without governance',
  'Critical patch applied outside change window',
  'No evidence of vendor remediation closure',
  'Overdue risk review packet',
  'Security training completion variance',
  'Non-customer facing endpoints missing monitoring',
  'Manual process bypass in CI pipeline',
  'Inconsistent key rotation cadence',
  'Insufficient legal review for DPA clauses',
  'Anomalous admin sign-ins on weekends',
  'Unreviewed exception from architecture board',
  'Incident post-mortem actions still open',
  'Audit evidence not reproducible from source',
  'Risk treatment owner changes not tracked',
];

const risks: Risk[] = Array.from({ length: 35 }, (_, idx) => {
  const likelihood = Math.max(1, Math.ceil(rng() * 5)) as Risk['likelihood'];
  const impact = Math.max(1, Math.ceil(rng() * 5)) as Risk['impact'];
  const treatmentType = treatments[Math.floor(rng() * treatments.length)]!;
  const linked = pickMany(controls.map((control) => control.id), 1 + Math.floor(rng() * 3), rng);
  const residual = Math.max(1, likelihood * impact - Math.floor(rng() * 8));
  const createdBy = personId(Math.floor(rng() * 15 + 1));
  return {
    id: `RISK-${String(idx + 1).padStart(3, '0')}`,
    createdAt: dateShift(-Math.floor(rng() * 180), rng),
    updatedAt: dateShift(-Math.floor(rng() * 20), rng),
    createdBy,
    activity: [],
    title: titles[idx % titles.length]!,
    ownerId: personId(Math.floor(rng() * 15 + 1)),
    likelihood,
    impact,
    inherentScore: likelihood * impact,
    residualScore: residual,
    treatmentType,
    treatmentPlan:
      treatmentType === 'Mitigate'
        ? 'Add guardrails, automate evidence collection, and re-assess monthly.'
        : treatmentType === 'Accept'
          ? 'Escalate to leadership and track waiver expiration by quarter.'
          : treatmentType === 'Transfer'
            ? 'Move control requirement to third-party service contract.'
            : 'Redesign affected process and de-scope risky function.',
    linkedControls: linked,
    status: statuses[Math.floor(rng() * statuses.length)]!,
    framework: frameworks[Math.floor(rng() * frameworks.length)]!,
    nextReview: dateShift(Math.floor(rng() * 90), rng),
  } as Risk;
});

export default risks;
