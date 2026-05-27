import { type ComponentType, type LazyExoticComponent, lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import { RouteBoundary } from "@/components/layout/RouteBoundary";
import { RouteSkeleton } from "@/components/layout/RouteSkeleton";

const LandingPage = lazy(() => import("@/pages/landing/LandingPage"));
const OverviewPage = lazy(() => import("@/pages/overview/OverviewPage"));
const FrameworksPage = lazy(() => import("@/pages/frameworks/FrameworksPage"));
const FrameworkDetailPage = lazy(() => import("@/pages/frameworks/FrameworkDetailPage"));
const ControlsPage = lazy(() => import("@/pages/controls/ControlsPage"));
const EvidencePage = lazy(() => import("@/pages/evidence/EvidencePage"));
const RisksPage = lazy(() => import("@/pages/risks/RisksPage"));
const VendorsPage = lazy(() => import("@/pages/vendors/VendorsPage"));
const VendorDetailPage = lazy(() => import("@/pages/vendors/VendorDetailPage"));
const AuditsPage = lazy(() => import("@/pages/audits/AuditsPage"));
const AuditDetailPage = lazy(() => import("@/pages/audits/AuditDetailPage"));
const IncidentsPage = lazy(() => import("@/pages/incidents/IncidentsPage"));
const IncidentDetailPage = lazy(() => import("@/pages/incidents/IncidentDetailPage"));
const PoliciesPage = lazy(() => import("@/pages/policies/PoliciesPage"));
const TrainingsPage = lazy(() => import("@/pages/trainings/TrainingsPage"));
const TasksPage = lazy(() => import("@/pages/tasks/TasksPage"));
const PeoplePage = lazy(() => import("@/pages/people/PeoplePage"));
const ReportsPage = lazy(() => import("@/pages/reports/ReportsPage"));
const SettingsPage = lazy(() => import("@/pages/settings/SettingsPage"));
const HelpPage = lazy(() => import("@/pages/settings/HelpPage"));
const PrimitivesGalleryPage = lazy(() => import("@/pages/shared/PrimitivesGalleryPage"));

function screen(title: string, Component: LazyExoticComponent<ComponentType>) {
  return (
    <RouteBoundary title={title}>
      <Suspense fallback={<RouteSkeleton />}>
        <Component />
      </Suspense>
    </RouteBoundary>
  );
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={screen("Landing", LandingPage)} />
        <Route path="/app" element={<AppLayout />}>
          <Route index element={screen("Overview", OverviewPage)} />
          <Route path="tasks" element={screen("Tasks", TasksPage)} />
          <Route path="frameworks" element={screen("Frameworks", FrameworksPage)} />
          <Route path="frameworks/:key" element={screen("Framework detail", FrameworkDetailPage)} />
          <Route path="controls" element={screen("Controls", ControlsPage)} />
          <Route path="evidence" element={screen("Evidence", EvidencePage)} />
          <Route path="risks" element={screen("Risks", RisksPage)} />
          <Route path="vendors" element={screen("Vendors", VendorsPage)} />
          <Route path="vendors/:id" element={screen("Vendor detail", VendorDetailPage)} />
          <Route path="audits" element={screen("Audits", AuditsPage)} />
          <Route path="audits/:id" element={screen("Audit detail", AuditDetailPage)} />
          <Route path="incidents" element={screen("Incidents", IncidentsPage)} />
          <Route path="incidents/:id" element={screen("Incident detail", IncidentDetailPage)} />
          <Route path="policies" element={screen("Policies", PoliciesPage)} />
          <Route path="trainings" element={screen("Trainings", TrainingsPage)} />
          <Route path="people" element={screen("People", PeoplePage)} />
          <Route path="reports" element={screen("Reports", ReportsPage)} />
          <Route path="settings" element={screen("Settings", SettingsPage)} />
          <Route path="help" element={screen("Help", HelpPage)} />
          <Route path="dev/primitives" element={screen("Primitives gallery", PrimitivesGalleryPage)} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
