/* file: src/data/tasks.ts */

import type { Task, TaskState, TaskPriority } from '../types/index.ts';
import { people } from './people.ts';
import { controls } from './controls.ts';
import { risks } from './risks.ts';

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}
const rand = seededRandom(66);

const states: TaskState[] = ['todo', 'in_progress', 'blocked', 'in_review', 'done'];
const priorities: TaskPriority[] = ['low', 'medium', 'high', 'critical'];

const taskTitles = [
  'Review IAM role permissions for production', 'Update incident response playbook', 'Complete SOC 2 evidence collection',
  'Schedule quarterly access review', 'Update vendor risk assessment for AWS', 'Document encryption key rotation procedure',
  'Review firewall rule changes', 'Complete security awareness training module', 'Update data processing agreement for Snowflake',
  'Run penetration test on new API endpoints', 'Review and approve change request CR-0421', 'Update business continuity plan',
  'Complete ISO 27001 internal audit prep', 'Review employee access certification results', 'Update data classification labels',
  'Validate backup restoration procedure', 'Review third-party pen test results', 'Complete risk treatment plan for RSK-001',
  'Update acceptable use policy for remote work', 'Review SIEM alert tuning rules', 'Complete privacy impact assessment',
  'Update vendor tier classification matrix', 'Document incident post-mortem for INC-007', 'Review API gateway ACLs',
  'Validate MFA enforcement across all tools', 'Update disaster recovery runbook', 'Complete GDPR data mapping update',
  'Review service account permissions quarterly', 'Update security training content', 'Complete vendor questionnaire for Datadog',
  'Patch critical vulnerabilities in production', 'Review network segmentation diagram', 'Update code signing certificate',
  'Complete annual security policy review', 'Validate backup encryption at rest', 'Review customer data access patterns',
  'Update secrets rotation schedule', 'Complete SOAR playbook integration', 'Review container image scanning results',
  'Update endpoint detection rules', 'Complete compliance automation pipeline setup', 'Review session timeout configuration',
  'Update API security gateway rules', 'Complete third-party dependency audit', 'Review database encryption status',
  'Update privileged access management workflow', 'Complete SOC 2 control testing', 'Review DNS security extensions',
  'Update email security gateway filters', 'Complete load testing for auth service', 'Review CDN security headers',
  'Update secrets management vault configuration', 'Complete vulnerability scan for new services', 'Review IDP configuration',
  'Update certificate expiry monitoring', 'Complete business impact analysis refresh', 'Review cross-account IAM roles',
  'Update security group ingress rules', 'Complete log retention policy implementation', 'Review CASB integration status',
  'Update DLP policy for outbound data', 'Complete SIEM integration for audit logs', 'Review WAF rule changes',
];

export const tasks: Task[] = taskTitles.map((title, i) => {
  const entityType = ['control', 'risk', 'audit', 'incident', 'evidence', 'policy'][Math.floor(rand() * 6)]!;
  const entityPool = entityType === 'control' ? controls : entityType === 'risk' ? risks : controls;
  const entity = entityPool[Math.floor(rand() * entityPool.length)];
  const hasDueDate = rand() > 0.3;

  return {
    id: `TSK-${String(i + 1).padStart(4, '0')}`,
    title,
    description: `Task: ${title}`,
    state: states[Math.floor(rand() * states.length)]!,
    priority: priorities[Math.floor(rand() * priorities.length)]!,
    assigneeId: people[Math.floor(rand() * people.length)]!.id,
    entityType,
    entityId: entity?.id ?? 'CTL-00001',
    ...(hasDueDate ? { dueDate: new Date(Date.now() + rand() * 60 * 86400000).toISOString() } : {}),
    createdAt: new Date(Date.now() - rand() * 120 * 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
    activity: [],
  };
});