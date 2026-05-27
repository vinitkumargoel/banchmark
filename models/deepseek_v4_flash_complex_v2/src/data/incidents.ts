/* file: src/data/incidents.ts */

import type { Incident, IncidentSeverity, IncidentState } from '../types/index.ts';
import { people } from './people.ts';

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}
const rand = seededRandom(11);

const severities: IncidentSeverity[] = ['sev1', 'sev2', 'sev3', 'sev4'];
const states: IncidentState[] = ['open', 'investigating', 'mitigated', 'resolved', 'closed'];

const incidentTitles = [
  'Brief degradation in API auth path', 'Unauthorized read on staging bucket', 'Vendor outage affecting customer notifications',
  'Elevated error rates on checkout flow', 'Suspicious login attempts from unusual IP range', 'Database query slowdown during peak hours',
  'SSL certificate expiration on primary domain', 'Memory leak in worker pool causing restarts', 'GitHub token exposed in build log',
  'Rate limiting triggered on customer-facing API', 'DNS resolution failure for CDN endpoint', 'Failed backup job for customer database',
  'Privilege escalation possibility identified in IAM', 'Phishing campaign targeting finance team', 'Excessive permissions on CI/CD service account',
  'Unencrypted data transfer detected between services', 'Third-party dependency with known CVE deployed', 'Cross-site scripting vulnerability in dashboard',
  'Elasticsearch cluster health degraded to yellow', 'Redis cache eviction causing latency spikes', 'S3 bucket misconfiguration exposing test data',
  'Broken reference monitor in authorization service', 'Container image with critical vulnerability promoted', 'SNS topic subscription exposed to external account',
  'Log aggregation pipeline dropping events from production',
];

export const incidents: Incident[] = incidentTitles.map((title, i) => {
  const severity = severities[Math.floor(rand() * severities.length)]!;
  const state = states[Math.floor(rand() * states.length)]!;
  const detectedAt = new Date(Date.now() - rand() * 270 * 86400000);
  const timeToMitigate = Math.floor(rand() * 120 * 60);
  const isMitigated = state !== 'open' && state !== 'investigating';
  const mitigatedAt = isMitigated ? new Date(detectedAt.getTime() + timeToMitigate * 1000) : undefined;
  const isResolved = state === 'resolved' || state === 'closed';
  const timeToResolve = isMitigated ? timeToMitigate + Math.floor(rand() * 48 * 3600) : undefined;
  const resolvedAt = isResolved && mitigatedAt ? new Date(detectedAt.getTime() + (timeToResolve ?? 0) * 1000) : undefined;
  const isClosed = state === 'closed';
  const closedAt = isClosed && (resolvedAt ?? mitigatedAt) ? new Date((resolvedAt ?? mitigatedAt!).getTime() + Math.floor(rand() * 7 * 86400000)) : undefined;

  return {
    id: `INC-${String(i + 1).padStart(4, '0')}`,
    title,
    severity,
    state,
    ownerId: people[Math.floor(rand() * people.length)]!.id,
    detectedAt: detectedAt.toISOString(),
    ...(mitigatedAt ? { mitigatedAt: mitigatedAt.toISOString() } : {}),
    ...(resolvedAt ? { resolvedAt: resolvedAt.toISOString() } : {}),
    ...(closedAt ? { closedAt: closedAt.toISOString() } : {}),
    ...(mitigatedAt ? { timeToMitigate } : {}),
    ...(resolvedAt ? { timeToResolve } : {}),
    description: `The incident "${title}" was detected on ${detectedAt.toISOString().split('T')[0]}.`,
    timeline: [
      { id: `TL-${i}-1`, timestamp: detectedAt.toISOString(), description: 'Incident detected', actorId: people[Math.floor(rand() * people.length)]!.id },
      { id: `TL-${i}-2`, timestamp: new Date(detectedAt.getTime() + 900000).toISOString(), description: 'Incident acknowledged', actorId: people[Math.floor(rand() * people.length)]!.id },
    ],
    affectedControlIds: [],
    ...(state === 'closed' ? { postMortem: 'Post-mortem completed. Root cause identified as configuration drift.' } : {}),
    createdAt: detectedAt.toISOString(),
    updatedAt: new Date().toISOString(),
    activity: [],
  };
});