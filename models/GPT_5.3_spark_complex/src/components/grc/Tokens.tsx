import { Badge } from '@/components/ui/Badge';
import { StatusDot } from '@/components/ui/StatusDot';
import { ControlStatus, EvidenceStatus, RiskStatus, IncidentSeverity, IncidentState, TaskState, AuditState } from '@/types/domain';

export function ControlStatusBadge({ status }: { status: ControlStatus }) {
  const tones = {
    implemented: 'success',
    in_progress: 'info',
    needs_review: 'warning',
    failing: 'danger',
    not_started: 'neutral',
  } as const;
  return <Badge tone={tones[status]}>{status.replace('_', ' ')}</Badge>;
}

export function EvidenceStatusBadge({ status }: { status: EvidenceStatus }) {
  const tones = {
    current: 'success',
    expiring_soon: 'warning',
    expired: 'danger',
    missing: 'neutral',
  } as const;
  return <Badge tone={tones[status]}>{status.replace('_', ' ')}</Badge>;
}

export function RiskStatusBadge({ status }: { status: RiskStatus }) {
  const tones = {
    identified: 'info',
    assessed: 'info',
    mitigating: 'warning',
    accepted: 'success',
    closed: 'neutral',
  } as const;
  return <Badge tone={tones[status]}>{status}</Badge>;
}

export function SeverityBadge({ severity }: { severity: IncidentSeverity | 'critical' | 'high' | 'medium' | 'low' }) {
  const color =
    severity === 'sev1' || severity === 'critical' ? 'var(--severity-critical)' :
    severity === 'sev2' || severity === 'high' ? 'var(--severity-high)' :
    severity === 'sev3' || severity === 'medium' ? 'var(--severity-medium)' : 'var(--severity-low)';
  return <span className="inline-flex items-center gap-1 rounded-sm border px-2 py-0.5 text-xs"> <StatusDot tone="neutral" /> {severity}</span>;
}

export function EntityId({ id }: { id: string }) {
  return <code className="font-mono text-sm">{id}</code>;
}
