import { StrictMode, useEffect, useMemo, useState } from 'react';
import { Navigate, useRoutes } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { ErrorBoundary } from '@/components/layout/RouteErrorBoundary';
import { ControlDrawer } from '@/components/grc/ControlDrawer';
import { RiskDrawer } from '@/components/grc/RiskDrawer';
import { CommandPalette } from '@/components/command/CommandPalette';
import { ShortcutsHelp } from '@/components/command/ShortcutsHelp';
import { useShortcut } from '@/hooks/useKeyboardShortcut';
import { initThemeSystemListeners } from '@/stores/ui';
import { LandingPage } from '@/pages/LandingPage';
import { OverviewPage } from '@/pages/app/OverviewPage';
import { FrameworksPage } from '@/pages/app/FrameworksPage';
import { FrameworkDetailPage } from '@/pages/app/FrameworkDetailPage';
import { ControlsPage } from '@/pages/app/ControlsPage';
import { EvidencePage } from '@/pages/app/EvidencePage';
import { RisksPage } from '@/pages/app/RisksPage';
import { VendorsPage } from '@/pages/app/VendorsPage';
import { VendorDetailPage } from '@/pages/app/VendorDetailPage';
import { AuditsPage } from '@/pages/app/AuditsPage';
import { AuditDetailPage } from '@/pages/app/AuditDetailPage';
import { IncidentsPage } from '@/pages/app/IncidentsPage';
import { IncidentDetailPage } from '@/pages/app/IncidentDetailPage';
import { PoliciesPage } from '@/pages/app/PoliciesPage';
import { TrainingsPage } from '@/pages/app/TrainingsPage';
import { PeoplePage } from '@/pages/app/PeoplePage';
import { TasksPage } from '@/pages/app/TasksPage';

function withBoundary(element: JSX.Element) {
  return <ErrorBoundary>{element}</ErrorBoundary>;
}

function AppShellRoute() {
  const [helpOpen, setHelpOpen] = useState(false);

  useEffect(() => {
    const cleanup = initThemeSystemListeners();
    return () => cleanup?.();
  }, []);

  useShortcut([{ key: '?', action: () => setHelpOpen(true) }]);

  const routes = useRoutes([
    { path: '/', element: <LandingPage /> },
    {
      path: '/app',
      element: (
        <>
          <AppShell />
          <ControlDrawer />
          <RiskDrawer />
          <CommandPalette />
          <ShortcutsHelp open={helpOpen} onClose={() => setHelpOpen(false)} />
        </>
      ),
      children: [
        { index: true, element: withBoundary(<OverviewPage />) },
        { path: 'frameworks', element: withBoundary(<FrameworksPage />) },
        { path: 'frameworks/:key', element: withBoundary(<FrameworkDetailPage />) },
        { path: 'controls', element: withBoundary(<ControlsPage />) },
        { path: 'controls/new', element: withBoundary(<ControlsPage />) },
        { path: 'evidence', element: withBoundary(<EvidencePage />) },
        { path: 'risks', element: withBoundary(<RisksPage />) },
        { path: 'risks/new', element: withBoundary(<RisksPage />) },
        { path: 'vendors', element: withBoundary(<VendorsPage />) },
        { path: 'vendors/:id', element: withBoundary(<VendorDetailPage />) },
        { path: 'audits', element: withBoundary(<AuditsPage />) },
        { path: 'audits/:id', element: withBoundary(<AuditDetailPage />) },
        { path: 'incidents', element: withBoundary(<IncidentsPage />) },
        { path: 'incidents/:id', element: withBoundary(<IncidentDetailPage />) },
        { path: 'policies', element: withBoundary(<PoliciesPage />) },
        { path: 'trainings', element: withBoundary(<TrainingsPage />) },
        { path: 'people', element: withBoundary(<PeoplePage />) },
        { path: 'tasks', element: withBoundary(<TasksPage />) },
        { path: 'reports', element: withBoundary(<ReportsPage />) },
        { path: 'settings', element: withBoundary(<SettingsPage />) },
      ],
    },
    { path: '*', element: <Navigate to="/" replace /> },
  ]);

  return routes;
}

function ReportsPage() {
  const reports = useMemo(
    () => ['Control effectiveness', 'Vendor performance', 'Audit readiness', 'Risk concentration', 'Evidence coverage', 'Policy updates'],
    [],
  );

  return (
    <div className="space-y-2">
      <h1 className="text-2xl font-semibold">Reports</h1>
      <ul className="space-y-1 text-sm">
        {reports.map((report) => (
          <li key={report} className="rounded border border-[var(--border)] p-3">
            {report}
          </li>
        ))}
      </ul>
    </div>
  );
}

function SettingsPage() {
  const sections = ['Organization', 'Members', 'Roles', 'Frameworks', 'Integrations', 'Notifications', 'API keys', 'SSO', 'Billing'];
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Settings</h1>
      <div className="grid gap-2 md:grid-cols-2">
        {sections.map((section) => (
          <div key={section} className="rounded border border-[var(--border)] p-4">
            {section}
          </div>
        ))}
      </div>
    </div>
  );
}

export function App() {
  return (
    <StrictMode>
      <AppShellRoute />
    </StrictMode>
  );
}
