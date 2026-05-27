import { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppLayout } from "./components/layout/AppLayout";
import { CommandPalette } from "./components/command/CommandPalette";
import { GlobalShortcutsProvider } from "./providers/GlobalShortcutsProvider";

// Lazy-loaded pages
const LandingPage = lazy(() => import("./pages/landing/LandingPage"));
const OverviewPage = lazy(() => import("./pages/overview/OverviewPage"));

const ControlsPage = lazy(() => import("./pages/controls/ControlsPage"));
const NewControlModal = lazy(() => import("./pages/controls/NewControlModal"));

const FrameworksPage = lazy(() => import("./pages/frameworks/FrameworksPage"));
const FrameworkDetailPage = lazy(() => import("./pages/frameworks/FrameworkDetailPage"));

const EvidencePage = lazy(() => import("./pages/evidence/EvidencePage"));

const RisksPage = lazy(() => import("./pages/risks/RisksPage"));
const NewRiskWizard = lazy(() => import("./pages/risks/NewRiskWizard"));

const VendorsPage = lazy(() => import("./pages/vendors/VendorsPage"));
const VendorDetailPage = lazy(() => import("./pages/vendors/VendorDetailPage"));
const NewVendorModal = lazy(() => import("./pages/vendors/NewVendorModal"));

const AuditsPage = lazy(() => import("./pages/audits/AuditsPage"));
const AuditDetailPage = lazy(() => import("./pages/audits/AuditDetailPage"));

const IncidentsPage = lazy(() => import("./pages/incidents/IncidentsPage"));
const IncidentDetailPage = lazy(() => import("./pages/incidents/IncidentDetailPage"));

const PoliciesPage = lazy(() => import("./pages/policies/PoliciesPage"));
const PolicyDetailDrawer = lazy(() => import("./pages/policies/PolicyDetailDrawer"));

const TasksPage = lazy(() => import("./pages/tasks/TasksPage"));

const PeoplePage = lazy(() => import("./pages/people/PeoplePage"));

const TrainingsPage = lazy(() => import("./pages/trainings/TrainingsPage"));

const ReportsPage = lazy(() => import("./pages/reports/ReportsPage"));

const SettingsPage = lazy(() => import("./pages/settings/SettingsPage"));

function PageLoader() {
  return (
    <div className="flex items-center justify-center h-full py-16">
      <div className="w-5 h-5 border-2 border-[var(--border)] border-t-[var(--accent)] rounded-full animate-spin" />
    </div>
  );
}

function AppRoutes() {
  return (
    <>
      <CommandPalette />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/app" element={<AppLayout />}>
          <Route index element={<Navigate to="/app/overview" replace />} />
          <Route path="overview" element={<OverviewPage />} />

          <Route path="controls" element={<ControlsPage />}>
            <Route path="new" element={<NewControlModal />} />
          </Route>

          <Route path="frameworks" element={<FrameworksPage />} />
          <Route path="frameworks/:key" element={<FrameworkDetailPage />} />

          <Route path="evidence" element={<EvidencePage />} />

          <Route path="risks" element={<RisksPage />}>
            <Route path="new" element={<NewRiskWizard />} />
          </Route>

          <Route path="vendors" element={<VendorsPage />}>
            <Route path="new" element={<NewVendorModal />} />
          </Route>
          <Route path="vendors/:id" element={<VendorDetailPage />} />

          <Route path="audits" element={<AuditsPage />} />
          <Route path="audits/:id" element={<AuditDetailPage />} />

          <Route path="incidents" element={<IncidentsPage />} />
          <Route path="incidents/:id" element={<IncidentDetailPage />} />

          <Route path="policies" element={<PoliciesPage />}>
            <Route path=":id" element={<PolicyDetailDrawer />} />
          </Route>

          <Route path="tasks" element={<TasksPage />} />

          <Route path="people" element={<PeoplePage />} />

          <Route path="trainings" element={<TrainingsPage />} />

          <Route path="reports" element={<ReportsPage />} />

          <Route path="settings" element={<SettingsPage />} />

          <Route path="*" element={<Navigate to="/app/overview" replace />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <GlobalShortcutsProvider>
          <AppRoutes />
        </GlobalShortcutsProvider>
      </Suspense>
    </BrowserRouter>
  );
}
