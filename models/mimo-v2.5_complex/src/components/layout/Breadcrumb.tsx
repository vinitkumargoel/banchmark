import { useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useEntitiesStore } from '../../stores/useEntitiesStore';

const routeLabels: Record<string, string> = {
  app: 'Overview',
  frameworks: 'Frameworks',
  controls: 'Controls',
  evidence: 'Evidence',
  risks: 'Risks',
  vendors: 'Vendors',
  audits: 'Audits',
  incidents: 'Incidents',
  policies: 'Policies',
  trainings: 'Trainings',
  tasks: 'Tasks',
  people: 'People',
  reports: 'Reports',
  settings: 'Settings',
  help: 'Help',
  new: 'New',
};

export function Breadcrumb() {
  const location = useLocation();
  const controls = useEntitiesStore((s) => s.controls);
  const frameworks = useEntitiesStore((s) => s.frameworks);

  const crumbs = useMemo(() => {
    const parts = location.pathname.split('/').filter(Boolean);
    const items: Array<{ label: string; path: string }> = [];

    let currentPath = '';
    for (const part of parts) {
      currentPath += `/${part}`;
      const label = routeLabels[part] || part;

      if (part.startsWith('CTL-') || part.startsWith('ctrl-')) {
        const ctrl = controls.find((c) => c.controlId === part || c.id === part);
        items.push({ label: ctrl?.name || part, path: currentPath });
      } else if (part === 'soc2' || part === 'iso27001' || part === 'hipaa' || part === 'gdpr' || part === 'pci_dss') {
        const fw = frameworks.find((f) => f.key === part);
        items.push({ label: fw?.name || label, path: currentPath });
      } else {
        items.push({ label, path: currentPath });
      }
    }

    return items;
  }, [location.pathname, controls, frameworks]);

  if (crumbs.length <= 1) {
    return crumbs[0] ? <span className="text-[13px] font-medium text-[var(--text-primary)]">{crumbs[0].label}</span> : null;
  }

  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-[13px]">
      {crumbs.map((crumb, i) => (
        <span key={crumb.path} className="flex items-center gap-1">
          {i > 0 && <ChevronRight className="h-3 w-3 text-[var(--text-tertiary)]" />}
          {i === crumbs.length - 1 ? (
            <span className="text-[var(--text-primary)] font-medium">{crumb.label}</span>
          ) : (
            <Link
              to={crumb.path}
              className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              {crumb.label}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}
