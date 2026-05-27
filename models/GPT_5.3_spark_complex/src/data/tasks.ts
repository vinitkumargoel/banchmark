import { createRng, dateNowShift, pickOne } from './seed';
import controls from './controls';
import risks from './risks';
import vendors from './vendors';
import audits from './audits';
import incidents from './incidents';
import evidence from './evidence';
import policies from './policies';
import trainings from './trainings';
import type { TaskItem, TaskState, ID, Priority } from '@/types/domain';

const rng = createRng(22);
const priorities: Priority[] = ['low', 'medium', 'high', 'critical'];
const states: TaskState[] = ['todo', 'in_progress', 'blocked', 'in_review', 'done'];

function personId(seed: number): string {
  return `person-${String(seed).padStart(2, '0')}`;
}

const entityBuckets: { type: TaskItem['entityType']; ids: ID[] }[] = [
  { type: 'control', ids: controls.map((control) => control.id) },
  { type: 'risk', ids: risks.map((risk) => risk.id) },
  { type: 'vendor', ids: vendors.map((vendor) => vendor.id) },
  { type: 'audit', ids: audits.map((audit) => audit.id) },
  { type: 'incident', ids: incidents.map((incident) => incident.id) },
  { type: 'evidence', ids: evidence.map((item) => item.id) },
  { type: 'policy', ids: policies.map((policy) => policy.id) },
  { type: 'training', ids: trainings.map((training) => training.id) },
];

const tasks: TaskItem[] = Array.from({ length: 60 }, (_, idx) => {
  const bucket = entityBuckets[Math.floor(rng() * entityBuckets.length)]!;
  const linkedEntityId = pickOne(bucket.ids, rng);
  return {
    id: `task-${String(idx + 1).padStart(4, '0')}`,
    title: `Action item ${idx + 1} for ${bucket.type} ${linkedEntityId}`,
    priority: priorities[Math.floor(rng() * priorities.length)]!,
    state: states[Math.floor(rng() * states.length)]!,
    ownerId: personId(Math.floor(rng() * 15 + 1)),
    dueDate: dateNowShift(Math.floor(rng() * 45)),
    entityType: bucket.type,
    linkedEntityId,
    createdAt: dateNowShift(-(idx + 14)),
    updatedAt: dateNowShift(-(idx % 12)),
    createdBy: personId(Math.floor(rng() * 15 + 1)),
    activity: [],
  } as TaskItem;
});

export default tasks;
