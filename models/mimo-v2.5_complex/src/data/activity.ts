import type { ActivityEvent } from '../types';

function generateActivity(): ActivityEvent[] {
  const actions = [
    'Updated control status to implemented',
    'Submitted evidence for review',
    'Approved policy version',
    'Created new risk assessment',
    'Completed vendor questionnaire',
    'Updated incident timeline',
    'Assigned task to team member',
    'Completed training module',
    'Reviewed access control list',
    'Updated firewall rules',
    'Closed audit finding',
    'Created new control',
    'Updated risk score',
    'Scheduled security review',
    'Completed penetration test',
    'Updated vulnerability report',
    'Approved change request',
    'Completed compliance check',
    'Updated disaster recovery plan',
    'Reviewed vendor assessment',
  ];

  const entityTypes = ['control', 'evidence', 'risk', 'vendor', 'audit', 'incident', 'policy', 'task', 'training'];
  const actorIds = ['p1', 'p2', 'p3', 'p4', 'p5', 'p7', 'p8', 'p9', 'p12', 'p15'];

  const events: ActivityEvent[] = [];

  for (let i = 0; i < 90; i++) {
    const daysAgo = Math.floor(Math.random() * 90);
    events.push({
      id: `act-${String(i + 1).padStart(3, '0')}`,
      entityType: entityTypes[i % entityTypes.length]!,
      entityId: `entity-${String((i % 30) + 1).padStart(3, '0')}`,
      action: actions[i % actions.length]!,
      actorId: actorIds[i % actorIds.length]!,
      timestamp: new Date(Date.now() - daysAgo * 86400000 - Math.floor(Math.random() * 86400000)).toISOString(),
    });
  }

  return events.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

export const activity: ActivityEvent[] = generateActivity();
