import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import { RouteErrorBoundary } from "@/components/layout/RouteErrorBoundary";
import { RouteSkeleton } from "@/pages/_shared/PageFrame";

const LandingPage = lazy(() => import("@/pages/LandingPage").then((module) => ({ default: module.LandingPage })));
const OverviewPage = lazy(() => import("@/pages/OverviewPage").then((module) => ({ default: module.OverviewPage })));
const FrameworksPage = lazy(() => import("@/pages/FrameworksPage").then((module) => ({ default: module.FrameworksPage })));
const FrameworkDetailPage = lazy(() => import("@/pages/FrameworkDetailPage").then((module) => ({ default: module.FrameworkDetailPage })));
const ControlsPage = lazy(() => import("@/pages/ControlsPage").then((module) => ({ default: module.ControlsPage })));
const NewControlModal = lazy(() => import("@/pages/controls/NewControlModal").then((module) => ({ default: module.NewControlModal })));
const EvidencePage = lazy(() => import("@/pages/EvidencePage").then((module) => ({ default: module.EvidencePage })));
const RisksPage = lazy(() => import("@/pages/RisksPage").then((module) => ({ default: module.RisksPage })));
const NewRiskModal = lazy(() => import("@/pages/risks/NewRiskModal").then((module) => ({ default: module.NewRiskModal })));
const VendorsPage = lazy(() => import("@/pages/VendorsPage").then((module) => ({ default: module.VendorsPage })));
const NewVendorModal = lazy(() => import("@/pages/vendors/NewVendorModal").then((module) => ({ default: module.NewVendorModal })));
const VendorDetailPage = lazy(() => import("@/pages/VendorDetailPage").then((module) => ({ default: module.VendorDetailPage })));
const AuditsPage = lazy(() => import("@/pages/AuditsPage").then((module) => ({ default: module.AuditsPage })));
const AuditDetailPage = lazy(() => import("@/pages/AuditDetailPage").then((module) => ({ default: module.AuditDetailPage })));
const IncidentsPage = lazy(() => import("@/pages/IncidentsPage").then((module) => ({ default: module.IncidentsPage })));
const IncidentDetailPage = lazy(() => import("@/pages/IncidentDetailPage").then((module) => ({ default: module.IncidentDetailPage })));
const PoliciesPage = lazy(() => import("@/pages/PoliciesPage").then((module) => ({ default: module.PoliciesPage })));
const TasksPage = lazy(() => import("@/pages/TasksPage").then((module) => ({ default: module.TasksPage })));
const PeoplePage = lazy(() => import("@/pages/PeoplePage").then((module) => ({ default: module.PeoplePage })));
const TrainingsPage = lazy(() => import("@/pages/TrainingsPage").then((module) => ({ default: module.TrainingsPage })));
const ReportsPage = lazy(() => import("@/pages/ReportsPage").then((module) => ({ default: module.ReportsPage })));
const SettingsPage = lazy(() => import("@/pages/SettingsPage").then((module) => ({ default: module.SettingsPage })));

function Shell({ children, routeName }: { children: JSX.Element; routeName: string }): JSX.Element {
  return <RouteErrorBoundary routeName={routeName}><Suspense fallback={<RouteSkeleton />}>{children}</Suspense></RouteErrorBoundary>;
}

function ControlsNewRoute(): JSX.Element {
  return <><ControlsPage /><NewControlModal /></>;
}

function RisksNewRoute(): JSX.Element {
  return <><RisksPage /><NewRiskModal /></>;
}

function VendorsNewRoute(): JSX.Element {
  return <><VendorsPage /><NewVendorModal /></>;
}

export default function App(): JSX.Element {
  return <Routes>
    <Route path="/" element={<Shell routeName="Landing"><LandingPage /></Shell>} />
    <Route path="/app" element={<AppLayout />}>
      <Route index element={<Shell routeName="Overview"><OverviewPage /></Shell>} />
      <Route path="frameworks" element={<Shell routeName="Frameworks"><FrameworksPage /></Shell>} />
      <Route path="frameworks/:key" element={<Shell routeName="Framework detail"><FrameworkDetailPage /></Shell>} />
      <Route path="controls" element={<Shell routeName="Controls"><ControlsPage /></Shell>} />
      <Route path="controls/new" element={<Shell routeName="New control"><ControlsNewRoute /></Shell>} />
      <Route path="evidence" element={<Shell routeName="Evidence"><EvidencePage /></Shell>} />
      <Route path="risks" element={<Shell routeName="Risks"><RisksPage /></Shell>} />
      <Route path="risks/new" element={<Shell routeName="New risk"><RisksNewRoute /></Shell>} />
      <Route path="vendors" element={<Shell routeName="Vendors"><VendorsPage /></Shell>} />
      <Route path="vendors/new" element={<Shell routeName="New vendor"><VendorsNewRoute /></Shell>} />
      <Route path="vendors/:id" element={<Shell routeName="Vendor detail"><VendorDetailPage /></Shell>} />
      <Route path="audits" element={<Shell routeName="Audits"><AuditsPage /></Shell>} />
      <Route path="audits/:id" element={<Shell routeName="Audit detail"><AuditDetailPage /></Shell>} />
      <Route path="incidents" element={<Shell routeName="Incidents"><IncidentsPage /></Shell>} />
      <Route path="incidents/:id" element={<Shell routeName="Incident detail"><IncidentDetailPage /></Shell>} />
      <Route path="policies" element={<Shell routeName="Policies"><PoliciesPage /></Shell>} />
      <Route path="tasks" element={<Shell routeName="Tasks"><TasksPage /></Shell>} />
      <Route path="people" element={<Shell routeName="People"><PeoplePage /></Shell>} />
      <Route path="trainings" element={<Shell routeName="Trainings"><TrainingsPage /></Shell>} />
      <Route path="reports" element={<Shell routeName="Reports"><ReportsPage /></Shell>} />
      <Route path="settings" element={<Shell routeName="Settings"><SettingsPage /></Shell>} />
      <Route path="*" element={<Navigate to="/app" replace />} />
    </Route>
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>;
}
