import controls from './controls';
import { createRng, dateShift, pickMany } from './seed';
import type { Evidence, EvidenceStatus } from '@/types/domain';

const rng = createRng(91);
const types: Evidence['type'][] = [
  'screenshot',
  'configuration',
  'policy_doc',
  'log_sample',
  'attestation',
  'report',
  'ticket',
];
const statuses: EvidenceStatus[] = ['current', 'expiring_soon', 'expired', 'missing'];
const weight = [0.55, 0.2, 0.15, 0.1];

function pickStatus(): EvidenceStatus {
  const roll = rng();
  let p = 0;
  for (let i = 0; i < statuses.length; i++) {
    const bucket = weight[i] ?? 0;
    p += bucket;
    if (roll <= p) {
      const status = statuses[i];
      if (status === undefined) {
        continue;
      }
      return status;
    }
  }
  return statuses[statuses.length - 1] ?? 'current';
}

function personId(seed: number): string {
  return `person-${String(seed).padStart(2, '0')}`;
}

const evidence: Evidence[] = Array.from({ length: 225 }, (_, idx) => {
  const linkCount = 1 + Math.floor(rng() * 3);
  const linked = pickMany(controls.map((control) => control.id), linkCount, rng);
  const dueIn = Math.floor(rng() * 90);
  const status = dueIn <= 30 && rng() > 0.6 ? 'expiring_soon' : pickStatus();
  return {
    id: `EVD-${String(idx + 1).padStart(4, '0')}`,
    createdAt: dateShift(-Math.floor(rng() * 300), rng),
    updatedAt: dateShift(-Math.floor(rng() * 50), rng),
    createdBy: personId(Math.floor(rng() * 15 + 1)),
    activity: [],
    type: types[Math.floor(rng() * types.length)]!,
    name: `Evidence pack ${idx + 1}`,
    status,
    controlIds: linked,
    lastCollected: dateShift(-Math.floor(rng() * 90), rng),
    nextDue: dateShift(dueIn, rng),
    ownerId: personId(Math.floor(rng() * 15 + 1)),
    source: ['CI pipeline', 'Policy library', 'Cloud console', 'Security ticket'][Math.floor(rng() * 4)]!,
  } as Evidence;
});

export default evidence;
