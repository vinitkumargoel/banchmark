// file: src/App.tsx
import { lazy, Suspense, type ComponentType } from "react";
import { Routes, Route } from "react-router-dom";
import { AppLayout } from "./components/layout/AppLayout";
import { RouteErrorBoundary } from "./components/layout/RouteErrorBoundary";
import { ToastProvider } from "./components/ui/Toast";
import { SkeletonCard } from "./components/ui/Skeleton";

const LandingPage = lazy(() => import("./pages/landing/LandingPage"));
const Overview = lazy(() => import("./pages/Overview"));
const Tasks = lazy(() => import("./pages/tasks/TasksPage"));
const Frameworks = lazy(() => import("./pages/frameworks/FrameworksPage"));
const FrameworkDetail = lazy(() => import("./pages/frameworks/FrameworkDetailPage"));
const Controls = lazy(() => import("./pages/controls/ControlsPage"));
const Evidence = lazy(() => import("./pages/evidence/EvidencePage"));
const Risks = lazy(() => import("./pages/risks/RisksPage"));
const Vendors = lazy(() => import("./pages/vendors/VendorsPage"));
const VendorDetail = lazy(() => import("./pages/vendors/VendorDetailPage"));
const Audits = lazy(() => import("./pages/audits/AuditsPage"));
const AuditDetail = lazy(() => import("./pages/audits/AuditDetailPage"));
const Incidents = lazy(() => import("./pages/incidents/IncidentsPage"));
const IncidentDetail = lazy(() => import("./pages/incidents/IncidentDetailPage"));
const Policies = lazy(() => import("./pages/policies/PoliciesPage"));
const Trainings = lazy(() => import("./pages/trainings/TrainingsPage"));
const People = lazy(() => import("./pages/people/PeoplePage"));
const Reports = lazy(() => import("./pages/ReportsPage"));
const Settings = lazy(() => import("./pages/SettingsPage"));

function RouteFallback() {
  return (
    <div className="p-6 space-y-4">
      <SkeletonCard rows={5} />
    </div>
  );
}

interface AppRoute {
  path: string;
  name: string;
  component: ComponentType<unknown>;
}

const appRoutes: AppRoute[] = [
  { path: "tasks", name: "Tasks", component: Tasks },
  { path: "frameworks", name: "Frameworks", component: Frameworks },
  { path: "frameworks/:key", name: "Framework Detail", component: FrameworkDetail },
  { path: "controls", name: "Controls", component: Controls },
  { path: "controls/new", name: "Controls", component: Controls },
  { path: "evidence", name: "Evidence", component: Evidence },
  { path: "risks", name: "Risks", component: Risks },
  { path: "vendors", name: "Vendors", component: Vendors },
  { path: "vendors/:id", name: "Vendor Detail", component: VendorDetail },
  { path: "audits", name: "Audits", component: Audits },
  { path: "audits/:id", name: "Audit Detail", component: AuditDetail },
  { path: "incidents", name: "Incidents", component: Incidents },
  { path: "incidents/:id", name: "Incident Detail", component: IncidentDetail },
  { path: "policies", name: "Policies", component: Policies },
  { path: "trainings", name: "Trainings", component: Trainings },
  { path: "people", name: "People", component: People },
  { path: "reports", name: "Reports", component: Reports },
  { path: "settings", name: "Settings", component: Settings },
];

export default function App() {
  return (
    <ToastProvider>
      <Routes>
        <Route path="/" element={<WrappedRoute name="Landing" Comp={LandingPage} />} />
        <Route path="/app" element={<AppLayout />}>
          <Route index element={<WrappedRoute name="Overview" Comp={Overview} />} />
          {appRoutes.map((r) => (
            <Route key={r.path} path={r.path} element={<WrappedRoute name={r.name} Comp={r.component} />} />
          ))}
        </Route>
      </Routes>
    </ToastProvider>
  );
}

function WrappedRoute({ name, Comp }: { name: string; Comp: ComponentType<unknown> }) {
  return (
    <RouteErrorBoundary routeName={name}>
      <Suspense fallback={<RouteFallback />}>
        <Comp />
      </Suspense>
    </RouteErrorBoundary>
  );
}
