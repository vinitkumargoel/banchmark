import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppLayout, RouteGuard } from "./components/layout";
import { Skeleton } from "./components/ui";

const LandingPage = lazy(() => import("./pages/LandingPage").then((m) => ({ default: m.LandingPage })));
const OverviewPage = lazy(() => import("./pages/overview/OverviewPage").then((m) => ({ default: m.OverviewPage })));
const FrameworksPage = lazy(() => import("./pages/frameworks/FrameworksPage").then((m) => ({ default: m.FrameworksPage })));
const FrameworkDetailPage = lazy(() => import("./pages/frameworks/FrameworkDetailPage").then((m) => ({ default: m.FrameworkDetailPage })));
const ControlsPage = lazy(() => import("./pages/controls/ControlsPage").then((m) => ({ default: m.ControlsPage })));
const EvidencePage = lazy(() => import("./pages/evidence/EvidencePage").then((m) => ({ default: m.EvidencePage })));
const RisksPage = lazy(() => import("./pages/risks/RisksPage").then((m) => ({ default: m.RisksPage })));
const VendorsPage = lazy(() => import("./pages/vendors/VendorsPage").then((m) => ({ default: m.VendorsPage })));
const VendorDetailPage = lazy(() => import("./pages/vendors/VendorDetailPage").then((m) => ({ default: m.VendorDetailPage })));
const AuditsPage = lazy(() => import("./pages/audits/AuditsPage").then((m) => ({ default: m.AuditsPage })));
const AuditDetailPage = lazy(() => import("./pages/audits/AuditDetailPage").then((m) => ({ default: m.AuditDetailPage })));
const IncidentsPage = lazy(() => import("./pages/incidents/IncidentsPage").then((m) => ({ default: m.IncidentsPage })));
const IncidentDetailPage = lazy(() => import("./pages/incidents/IncidentDetailPage").then((m) => ({ default: m.IncidentDetailPage })));
const PoliciesPage = lazy(() => import("./pages/policies/PoliciesPage").then((m) => ({ default: m.PoliciesPage })));
const TasksPage = lazy(() => import("./pages/tasks/TasksPage").then((m) => ({ default: m.TasksPage })));
const PeoplePage = lazy(() => import("./pages/people/PeoplePage").then((m) => ({ default: m.PeoplePage })));
const TrainingsPage = lazy(() => import("./pages/trainings/TrainingsPage").then((m) => ({ default: m.TrainingsPage })));
const ReportsPage = lazy(() => import("./pages/reports/ReportsPage").then((m) => ({ default: m.ReportsPage })));
const ReportDetailPage = lazy(() => import("./pages/reports/ReportDetailPage").then((m) => ({ default: m.ReportDetailPage })));
const SettingsPage = lazy(() => import("./pages/settings/SettingsPage").then((m) => ({ default: m.SettingsPage })));
const HelpPage = lazy(() => import("./pages/HelpPage").then((m) => ({ default: m.HelpPage })));
const PrimitivesGalleryPage = lazy(() => import("./pages/PrimitivesGalleryPage").then((m) => ({ default: m.PrimitivesGalleryPage })));

function RouteSlot({ name, element }: { name: string; element: JSX.Element }) {
  return (
    <Suspense fallback={<Skeleton className="h-56 w-full" />}>
      <RouteGuard name={name}>{element}</RouteGuard>
    </Suspense>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RouteSlot name="Landing" element={<LandingPage />} />} />
        <Route path="/app" element={<AppLayout />}>
          <Route index element={<RouteSlot name="Overview" element={<OverviewPage />} />} />
          <Route path="tasks" element={<RouteSlot name="Tasks" element={<TasksPage />} />} />
          <Route path="frameworks" element={<RouteSlot name="Frameworks" element={<FrameworksPage />} />} />
          <Route path="frameworks/:key" element={<RouteSlot name="Framework detail" element={<FrameworkDetailPage />} />} />
          <Route path="controls" element={<RouteSlot name="Controls" element={<ControlsPage />} />} />
          <Route path="controls/new" element={<RouteSlot name="Controls new" element={<ControlsPage />} />} />
          <Route path="evidence" element={<RouteSlot name="Evidence" element={<EvidencePage />} />} />
          <Route path="risks" element={<RouteSlot name="Risks" element={<RisksPage />} />} />
          <Route path="risks/new" element={<RouteSlot name="Risks new" element={<RisksPage />} />} />
          <Route path="vendors" element={<RouteSlot name="Vendors" element={<VendorsPage />} />} />
          <Route path="vendors/new" element={<RouteSlot name="Vendors new" element={<VendorsPage />} />} />
          <Route path="vendors/:id" element={<RouteSlot name="Vendor detail" element={<VendorDetailPage />} />} />
          <Route path="audits" element={<RouteSlot name="Audits" element={<AuditsPage />} />} />
          <Route path="audits/:id" element={<RouteSlot name="Audit detail" element={<AuditDetailPage />} />} />
          <Route path="incidents" element={<RouteSlot name="Incidents" element={<IncidentsPage />} />} />
          <Route path="incidents/:id" element={<RouteSlot name="Incident detail" element={<IncidentDetailPage />} />} />
          <Route path="policies" element={<RouteSlot name="Policies" element={<PoliciesPage />} />} />
          <Route path="trainings" element={<RouteSlot name="Trainings" element={<TrainingsPage />} />} />
          <Route path="people" element={<RouteSlot name="People" element={<PeoplePage />} />} />
          <Route path="reports" element={<RouteSlot name="Reports" element={<ReportsPage />} />} />
          <Route path="reports/:slug" element={<RouteSlot name="Report detail" element={<ReportDetailPage />} />} />
          <Route path="settings" element={<RouteSlot name="Settings" element={<SettingsPage />} />} />
          <Route path="help" element={<RouteSlot name="Help" element={<HelpPage />} />} />
          <Route path="primitives" element={<RouteSlot name="Primitives gallery" element={<PrimitivesGalleryPage />} />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
