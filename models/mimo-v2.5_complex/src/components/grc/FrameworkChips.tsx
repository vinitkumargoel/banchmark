import { Badge, type BadgeVariant } from '../ui/Badge';
import type { FrameworkKey } from '../../types';

const frameworkColors: Record<FrameworkKey, BadgeVariant> = {
  soc2: 'info',
  iso27001: 'success',
  hipaa: 'warning',
  gdpr: 'danger',
  pci_dss: 'outline',
};

const frameworkLabels: Record<FrameworkKey, string> = {
  soc2: 'SOC 2',
  iso27001: 'ISO 27001',
  hipaa: 'HIPAA',
  gdpr: 'GDPR',
  pci_dss: 'PCI-DSS',
};

interface FrameworkChipsProps {
  frameworks: FrameworkKey[];
  className?: string;
}

export function FrameworkChips({ frameworks, className }: FrameworkChipsProps) {
  return (
    <div className={`flex flex-wrap gap-1 ${className ?? ''}`}>
      {frameworks.map((fw) => (
        <Badge key={fw} variant={frameworkColors[fw]}>
          {frameworkLabels[fw]}
        </Badge>
      ))}
    </div>
  );
}
