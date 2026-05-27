import frameworks from './frameworks';
import { createRng, pickOne, pickMany, dateShift } from './seed';
import type { Control, FrameworkKey, ID, ControlStatus } from '@/types/domain';

const statuses: ControlStatus[] = [
  'implemented',
  'in_progress',
  'needs_review',
  'failing',
  'not_started',
];

const statusWeights = [0.55, 0.2, 0.1, 0.08, 0.07];
const frameworkIds = frameworks.map((framework) => framework.id);
const rng = createRng(42);

function pickStatus(): ControlStatus {
  const roll = rng();
  let total = 0;
  for (let i = 0; i < statuses.length; i++) {
    const weight = statusWeights[i] ?? 0;
    total += weight;
    if (roll <= total) {
      const status = statuses[i];
      if (status === undefined) {
        continue;
      }
      return status;
    }
  }
  return statuses[statuses.length - 1] ?? 'not_started';
}

function frameworkRequirements(index: number): { frameworkId: FrameworkKey; requirementId: string }[] {
  const count = Math.max(1, Math.ceil(rng() * 3));
  const selected = pickMany(frameworkIds, count, rng);
  return selected.map((frameworkId) => {
    const requirementNumber =
      frameworkId === 'soc2'
        ? `CC${1 + Math.floor(rng() * 9)}`
        : frameworkId === 'iso27001'
          ? `A.${5 + Math.floor(rng() * 14)}-${1 + Math.floor(rng() * 4)}`
          : frameworkId === 'hipaa'
            ?
              ['Admin', 'Physical', 'Technical'][Math.floor(rng() * 3)]
            : frameworkId === 'gdpr'
              ? ['Art', 'Sec', 'Data', 'Bre'][Math.floor(rng() * 4)]
              : ['Req1', 'Req2', 'Req3', 'Req4', 'Req5'][Math.floor(rng() * 5)];
    return { frameworkId, requirementId: `${frameworkId.toUpperCase()}-${requirementNumber}` };
  });
}

const controls: Control[] = Array.from({ length: 130 }, (_, idx) => {
  const ownerSeed = 1 + Math.floor(rng() * 15);
  const status = pickStatus();
  const last = Math.floor(rng() * 140) - 90;
  const next = Math.floor(rng() * 180) - 45;
  return {
    id: `CTL-${String(idx + 1).padStart(5, '0')}`,
    createdAt: dateShift(-Math.floor(rng() * 365), rng),
    updatedAt: dateShift(Math.floor(rng() * 40), rng),
    createdBy: `person-0${ownerSeed}`,
    activity: [],
    framework_requirements: frameworkRequirements(idx),
    name: `Control ${idx + 1}: ${['Access review', 'Data retention', 'Encryption', 'Policy lifecycle', 'Incident escalation', 'Vendor review'][Math.floor(rng() * 6)]}`,
    status,
    ownerId: `person-0${ownerSeed}`,
    evidenceCount: 0,
    lastReviewed: dateShift(last, rng),
    nextReview: dateShift(next, rng),
    description: 'Implemented as part of the control plane baseline for this framework.',
    implementationGuidance:
      'Use approved templates and complete required evidence uploads before the next review cycle.',
    testProcedure: 'Validate ownership, evidence freshness, and compensating controls in reviewer checklist.',
  } as Control;
});

export default controls;
