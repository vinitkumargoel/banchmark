import { lazy, Suspense } from "react";
import type { ReactNode } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "./components/layout/AppLayout";
import { RouteErrorBoundary } from "./components/layout/RouteErrorBoundary";
import { Skeleton } from "./components/ui";

const Landing = lazy(() => import("./pages/landing/LandingPage"));
const Overview = lazy(() => import("./pages/OverviewPage"));
const Frameworks = lazy(() => import("./pages/frameworks/FrameworksPage"));
const FrameworkDetail = lazy(() => import("./pages/frameworks/FrameworkDetailPage"));
const Controls = lazy(() => import("./pages/controls/ControlsPage"));
const Evidence = lazy(() => import("./pages/EvidencePage"));
const Risks = lazy(() => import("./pages/risks/RisksPage"));
const Vendors = lazy(() => import("./pages/vendors/VendorsPage"));
const VendorDetail = lazy(() => import("./pages/vendors/VendorDetailPage"));
const Audits = lazy(() => import("./pages/audits/AuditsPage"));
const AuditDetail = lazy(() => import("./pages/audits/AuditDetailPage"));
const Incidents = lazy(() => import("./pages/incidents/IncidentsPage"));
const IncidentDetail = lazy(() => import("./pages/incidents/IncidentDetailPage"));
const Policies = lazy(() => import("./pages/admin/PoliciesPage"));
const Tasks = lazy(() => import("./pages/admin/TasksPage"));
const People = lazy(() => import("./pages/admin/PeoplePage"));
const Trainings = lazy(() => import("./pages/admin/TrainingsPage"));
const Reports = lazy(() => import("./pages/admin/ReportsPage"));
const Settings = lazy(() => import("./pages/admin/SettingsPage"));
const Help = lazy(() => import("./pages/admin/HelpPage"));

export default function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        <Route path="/" element={<Page label="Landing"><Landing /></Page>} />
        <Route path="/app" element={<AppLayout />}>
          <Route index element={<Page label="Overview"><Overview /></Page>} />
          <Route path="frameworks" element={<Page label="Frameworks"><Frameworks /></Page>} />
          <Route path="frameworks/:key" element={<Page label="Framework detail"><FrameworkDetail /></Page>} />
          <Route path="controls" element={<Page label="Controls"><Controls /></Page>} />
          <Route path="controls/new" element={<Page label="New control"><Controls /></Page>} />
          <Route path="evidence" element={<Page label="Evidence"><Evidence /></Page>} />
          <Route path="risks" element={<Page label="Risks"><Risks /></Page>} />
          <Route path="risks/new" element={<Page label="New risk"><Risks /></Page>} />
          <Route path="vendors" element={<Page label="Vendors"><Vendors /></Page>} />
          <Route path="vendors/new" element={<Page label="New vendor"><Vendors /></Page>} />
          <Route path="vendors/:id" element={<Page label="Vendor detail"><VendorDetail /></Page>} />
          <Route path="audits" element={<Page label="Audits"><Audits /></Page>} />
          <Route path="audits/:id" element={<Page label="Audit detail"><AuditDetail /></Page>} />
          <Route path="incidents" element={<Page label="Incidents"><Incidents /></Page>} />
          <Route path="incidents/:id" element={<Page label="Incident detail"><IncidentDetail /></Page>} />
          <Route path="policies" element={<Page label="Policies"><Policies /></Page>} />
          <Route path="tasks" element={<Page label="Tasks"><Tasks /></Page>} />
          <Route path="people" element={<Page label="People"><People /></Page>} />
          <Route path="trainings" element={<Page label="Trainings"><Trainings /></Page>} />
          <Route path="reports" element={<Page label="Reports"><Reports /></Page>} />
          <Route path="settings" element={<Page label="Settings"><Settings /></Page>} />
          <Route path="help" element={<Page label="Help"><Help /></Page>} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

function Page({ label, children }: { label: string; children: ReactNode }) {
  return (
    <RouteErrorBoundary label={label}>
      <Suspense fallback={<Skeleton className="h-80" />}>{children}</Suspense>
    </RouteErrorBoundary>
  );
}
