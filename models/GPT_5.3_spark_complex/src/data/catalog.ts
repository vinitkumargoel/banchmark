import people from './people';
import frameworks from './frameworks';
import controls from './controls';
import evidence from './evidence';
import risks from './risks';
import vendors from './vendors';
import audits from './audits';
import incidents from './incidents';
import policies from './policies';
import trainings from './trainings';
import tasks from './tasks';
import { createRng, dateNowShift } from './seed';
import type { ActivityEvent, AuditRequest, Audit, Framework, FrameworkKey, ID } from '@/types/domain';

const rng = createRng(7);

function nextEvent(entityType: string, entityId: ID, action: string, actorId: string): ActivityEvent {
  return {
    id: `evt-${Math.floor(rng() * 1_000_000)}`,
    timestamp: dateNowShift(-Math.floor(rng() * 10)),
    actorId,
    message: action,
    action,
    entityType,
    entityId,
    metadata: {},
  };
}

const controlsWithEvidence = controls.map((control) => ({
  ...control,
  evidenceCount: evidence.filter((item) => item.controlIds.includes(control.id)).length,
}));

const tasksWithOwner = tasks.map((task) => {
  const ownerId = task.ownerId;
  const currentOwner = people.find((person) => person.id === ownerId)?.id ?? people[0]!.id;
  return {
    ...task,
    ownerId: currentOwner,
    activity: [nextEvent('task', task.id, 'Task created', task.createdBy)],
  };
});

const activitySeed: ActivityEvent[] = [
  ...controlsWithEvidence.map((control) => nextEvent('control', control.id, 'Control seeded', control.ownerId)),
  ...risks.map((risk) => nextEvent('risk', risk.id, 'Risk seeded', risk.ownerId)),
  ...vendors.map((vendor) => nextEvent('vendor', vendor.id, 'Vendor seeded', vendor.ownerId)),
  ...incidents.map((incident) => nextEvent('incident', incident.id, 'Incident seeded', incident.ownerId)),
  ...tasksWithOwner.map((task) => nextEvent('task', task.id, 'Task seeded', task.ownerId)),
].slice(0, 1_000);

const frameworkById = Object.fromEntries(frameworks.map((item) => [item.id, item] as [FrameworkKey, Framework])) as Record<
  FrameworkKey,
  Framework
>;

export const domainData = {
  people,
  frameworks: frameworkById,
  controls: controlsWithEvidence,
  evidence,
  risks,
  vendors,
  audits,
  incidents,
  policies,
  trainings,
  tasks: tasksWithOwner,
  activity: activitySeed,
};

export { controlsWithEvidence, frameworkById };
