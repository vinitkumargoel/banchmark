import { Badge, type BadgeVariant } from '../ui/Badge';
import type { ControlStatus, EvidenceStatus, RiskStatus, IncidentState, AuditState, PolicyState, TaskState } from '../../types';

const controlStatusMap: Record<ControlStatus, { label: string; variant: BadgeVariant }> = {
  implemented: { label: 'Implemented', variant: 'success' },
  in_progress: { label: 'In Progress', variant: 'info' },
  needs_review: { label: 'Needs Review', variant: 'warning' },
  failing: { label: 'Failing', variant: 'danger' },
  not_started: { label: 'Not Started', variant: 'default' },
};

const evidenceStatusMap: Record<EvidenceStatus, { label: string; variant: BadgeVariant }> = {
  current: { label: 'Current', variant: 'success' },
  expiring_soon: { label: 'Expiring Soon', variant: 'warning' },
  expired: { label: 'Expired', variant: 'danger' },
  missing: { label: 'Missing', variant: 'default' },
};

const riskStatusMap: Record<RiskStatus, { label: string; variant: BadgeVariant }> = {
  identified: { label: 'Identified', variant: 'default' },
  assessed: { label: 'Assessed', variant: 'info' },
  mitigating: { label: 'Mitigating', variant: 'warning' },
  accepted: { label: 'Accepted', variant: 'default' },
  closed: { label: 'Closed', variant: 'success' },
};

const incidentStateMap: Record<IncidentState, { label: string; variant: BadgeVariant }> = {
  open: { label: 'Open', variant: 'danger' },
  investigating: { label: 'Investigating', variant: 'warning' },
  mitigated: { label: 'Mitigated', variant: 'info' },
  resolved: { label: 'Resolved', variant: 'success' },
  closed: { label: 'Closed', variant: 'default' },
};

const auditStateMap: Record<AuditState, { label: string; variant: BadgeVariant }> = {
  scoping: { label: 'Scoping', variant: 'default' },
  fieldwork: { label: 'Fieldwork', variant: 'info' },
  remediation: { label: 'Remediation', variant: 'warning' },
  issued: { label: 'Issued', variant: 'success' },
  closed: { label: 'Closed', variant: 'default' },
};

const policyStateMap: Record<PolicyState, { label: string; variant: BadgeVariant }> = {
  draft: { label: 'Draft', variant: 'default' },
  in_review: { label: 'In Review', variant: 'info' },
  approved: { label: 'Approved', variant: 'success' },
  published: { label: 'Published', variant: 'success' },
  retired: { label: 'Retired', variant: 'default' },
};

const taskStateMap: Record<TaskState, { label: string; variant: BadgeVariant }> = {
  todo: { label: 'To Do', variant: 'default' },
  in_progress: { label: 'In Progress', variant: 'info' },
  blocked: { label: 'Blocked', variant: 'danger' },
  in_review: { label: 'In Review', variant: 'warning' },
  done: { label: 'Done', variant: 'success' },
};

interface StatusBadgeProps {
  status: ControlStatus | EvidenceStatus | RiskStatus | IncidentState | AuditState | PolicyState | TaskState;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const map = {
    ...controlStatusMap,
    ...evidenceStatusMap,
    ...riskStatusMap,
    ...incidentStateMap,
    ...auditStateMap,
    ...policyStateMap,
    ...taskStateMap,
  } as Record<string, { label: string; variant: BadgeVariant }>;

  const info = map[status] || { label: status, variant: 'default' as BadgeVariant };
  return <Badge variant={info.variant}>{info.label}</Badge>;
}
