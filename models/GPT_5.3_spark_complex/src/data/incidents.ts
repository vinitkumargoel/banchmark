import { createRng, dateNowShift } from './seed';
import type { Incident, IncidentSeverity, IncidentState } from '@/types/domain';

const rng = createRng(81);

function personId(seed: number): string {
  return `person-${String(seed).padStart(2, '0')}`;
}

const titles = [
  'Brief degradation in API auth path',
  'Unauthorized read on staging bucket discovered by routine review',
  'Vendor outage affecting customer notifications',
  'Configuration drift in observability pipeline',
  'Intermittent dashboard timeout during peak traffic',
  'Phishing simulation compromise attempt',
  'Credential stuffing alert for admin portal',
  'Sporadic key rotation failure on service',
  'Unexpected access token scope expansion',
  'Cloud storage latency across regions',
  'Unapproved software installed by contractors',
  'Webhook endpoint misrouting incidents',
  'Data export endpoint exceeded throttling limits',
  'Log ingestion lag beyond SLA in two clusters',
  'Patch deployment missing rollback marker',
  'Legacy container exposed debug flag',
  'Service dependency timeout in payroll jobs',
  'Unauthorized schema change in analytics warehouse',
  'Third-party service certificate not renewed',
  'Customer-facing portal failed browser CSP checks',
  'SSO session fixation in support console',
  'Network ACL mismatch in staging VPC',
  'Outage during regional DNS failover',
  'Email alert channel backlog due to provider issue',
  'Duplicate payment processing bug',
  'Security scan failed in CI for branch merge window',
];

const incidents: Incident[] = Array.from({ length: 25 }, (_, idx) => {
  const detectedDays = -Math.floor(rng() * 270);
  const state = ['open', 'investigating', 'mitigated', 'resolved', 'closed'][Math.floor(rng() * 5)] as IncidentState;
  return {
    id: `INC-${String(idx + 1).padStart(4, '0')}`,
    title: titles[idx % titles.length]!,
    description: 'Post-incident review confirms impact containment was initiated within normal response playbook.',
    severity: ['sev1', 'sev2', 'sev3', 'sev4'][Math.floor(rng() * 4)] as IncidentSeverity,
    state,
    ownerId: personId(Math.floor(rng() * 15 + 1)),
    detectedAt: dateNowShift(detectedDays),
    mitigatedAt: state === 'open' ? null : dateNowShift(detectedDays + 2 + Math.floor(rng() * 3)),
    resolvedAt: ['resolved', 'closed'].includes(state) ? dateNowShift(detectedDays + 5 + Math.floor(rng() * 7)) : null,
    createdAt: dateNowShift(detectedDays),
    updatedAt: dateNowShift(detectedDays + Math.floor(rng() * 2)),
    createdBy: personId(idx + 1),
    activity: [],
  } as Incident;
});

export default incidents;
