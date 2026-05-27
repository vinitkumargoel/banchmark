import type { IncidentSeverity } from '../../types';
import { StatusDot } from '../ui/StatusDot';

const severityVariant: Record<IncidentSeverity, 'danger' | 'warning' | 'info' | 'muted'> = {
  sev1: 'danger',
  sev2: 'warning',
  sev3: 'info',
  sev4: 'muted',
};

interface SeverityDotProps {
  severity: IncidentSeverity;
}

export function SeverityDot({ severity }: SeverityDotProps) {
  return <StatusDot variant={severityVariant[severity]} />;
}
