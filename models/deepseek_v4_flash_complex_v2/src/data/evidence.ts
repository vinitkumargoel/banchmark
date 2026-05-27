/* file: src/data/evidence.ts */

import type { Evidence, EvidenceType } from '../types/index.ts';
import { controls } from './controls.ts';

const types: EvidenceType[] = ['screenshot', 'configuration_export', 'policy_doc', 'log_sample', 'attestation', 'report', 'ticket'];

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}
const rand = seededRandom(99);

export const evidence: Evidence[] = [];

for (let i = 0; i < 225; i++) {
  const type = types[Math.floor(rand() * types.length)]!;
  const numControls = Math.floor(rand() * 4) + 1;
  const controlIds: string[] = [];
  for (let c = 0; c < numControls; c++) {
    const ctrl = controls[Math.floor(rand() * controls.length)];
    if (ctrl && !controlIds.includes(ctrl.id)) controlIds.push(ctrl.id);
  }

  const nextDue = new Date(Date.now() + rand() * 120 * 86400000);
  const isExpiring = i < 25;
  const statusVal = rand();
  const status = isExpiring ? 'expiring_soon' : statusVal < 0.6 ? 'current' : statusVal < 0.8 ? 'expired' : 'missing';

  evidence.push({
    id: `EVD-${String(i + 1).padStart(5, '0')}`,
    name: `${type.replace('_', ' ')} evidence item #${i + 1}`,
    type,
    status: status as Evidence['status'],
    source: ['AWS Config', 'GCP Audit Logs', 'Datadog', 'Sentry', 'Manual upload', 'Terraform', 'GitHub Actions'][Math.floor(rand() * 7)]!,
    controlIds,
    ownerId: ['P-001', 'P-002', 'P-003', 'P-008', 'P-012', 'P-009'][Math.floor(rand() * 6)]!,
    lastCollected: new Date(Date.now() - rand() * 60 * 86400000).toISOString(),
    nextDue: nextDue.toISOString(),
    createdAt: new Date(Date.now() - rand() * 120 * 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
    activity: [],
  });
}