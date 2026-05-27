import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppLayout } from "./components/layout/AppLayout";
import { ErrorBoundary } from "./components/layout/ErrorBoundary";
import { ToastProvider } from "./components/ui/Toast";
import { Skeleton } from "./components/ui/Skeleton";

// Lazy-loaded pages
const OverviewPage = lazy(() => import("./pages/OverviewPage"));
const FrameworksPage = lazy(() => import("./pages/FrameworksPage"));
const ControlsPage = lazy(() => import("./pages/ControlsPage"));
const EvidencePage = lazy(() => import("./pages/EvidencePage"));
const RisksPage = lazy(() => import("./pages/RisksPage"));
const VendorsPage = lazy(() => import("./pages/VendorsPage"));
const AuditsPage = lazy(() => import("./pages/AuditsPage"));
const IncidentsPage = lazy(() => import("./pages/IncidentsPage"));
const PoliciesPage = lazy(() => import("./pages/PoliciesPage"));
const TrainingsPage = lazy(() => import("./pages/TrainingsPage"));
const TasksPage = lazy(() => import("./pages/TasksPage"));
const PeoplePage = lazy(() => import("./pages/PeoplePage"));
const ReportsPage = lazy(() => import("./pages/ReportsPage"));
const SettingsPage = lazy(() => import("./pages/SettingsPage"));
const LandingPage = lazy(() => import("./pages/LandingPage"));

function PageSuspense({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<PageSkeleton />}>{children}</Suspense>;
}

function PageSkeleton() {
  return (
    <div className="p-6 space-y-4">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-4 w-96" />
      <div className="grid grid-cols-4 gap-4 mt-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <Skeleton key={i} className="h-24" />
        ))}
      </div>
    </div>
  );
}

function RouteErrorBoundary({ name, children }: { name: string; children: React.ReactNode }) {
  return <ErrorBoundary routeName={name}>{children}</ErrorBoundary>;
}

export default function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <PageSuspense>
                <LandingPage />
              </PageSuspense>
            }
          />
          <Route path="/app" element={<AppLayout />}>
            <Route
              index
              element={
                <RouteErrorBoundary name="Overview">
                  <PageSuspense>
                    <OverviewPage />
                  </PageSuspense>
                </RouteErrorBoundary>
              }
            />
            <Route
              path="frameworks"
              element={
                <RouteErrorBoundary name="Frameworks">
                  <PageSuspense>
                    <FrameworksPage />
                  </PageSuspense>
                </RouteErrorBoundary>
              }
            />
            <Route
              path="frameworks/:key"
              element={
                <RouteErrorBoundary name="Framework Detail">
                  <PageSuspense>
                    <FrameworksPage />
                  </PageSuspense>
                </RouteErrorBoundary>
              }
            />
            <Route
              path="controls"
              element={
                <RouteErrorBoundary name="Controls">
                  <PageSuspense>
                    <ControlsPage />
                  </PageSuspense>
                </RouteErrorBoundary>
              }
            />
            <Route
              path="evidence"
              element={
                <RouteErrorBoundary name="Evidence">
                  <PageSuspense>
                    <EvidencePage />
                  </PageSuspense>
                </RouteErrorBoundary>
              }
            />
            <Route
              path="risks"
              element={
                <RouteErrorBoundary name="Risks">
                  <PageSuspense>
                    <RisksPage />
                  </PageSuspense>
                </RouteErrorBoundary>
              }
            />
            <Route
              path="vendors"
              element={
                <RouteErrorBoundary name="Vendors">
                  <PageSuspense>
                    <VendorsPage />
                  </PageSuspense>
                </RouteErrorBoundary>
              }
            />
            <Route
              path="vendors/:id"
              element={
                <RouteErrorBoundary name="Vendor Detail">
                  <PageSuspense>
                    <VendorsPage />
                  </PageSuspense>
                </RouteErrorBoundary>
              }
            />
            <Route
              path="audits"
              element={
                <RouteErrorBoundary name="Audits">
                  <PageSuspense>
                    <AuditsPage />
                  </PageSuspense>
                </RouteErrorBoundary>
              }
            />
            <Route
              path="audits/:id"
              element={
                <RouteErrorBoundary name="Audit Detail">
                  <PageSuspense>
                    <AuditsPage />
                  </PageSuspense>
                </RouteErrorBoundary>
              }
            />
            <Route
              path="incidents"
              element={
                <RouteErrorBoundary name="Incidents">
                  <PageSuspense>
                    <IncidentsPage />
                  </PageSuspense>
                </RouteErrorBoundary>
              }
            />
            <Route
              path="incidents/:id"
              element={
                <RouteErrorBoundary name="Incident Detail">
                  <PageSuspense>
                    <IncidentsPage />
                  </PageSuspense>
                </RouteErrorBoundary>
              }
            />
            <Route
              path="policies"
              element={
                <RouteErrorBoundary name="Policies">
                  <PageSuspense>
                    <PoliciesPage />
                  </PageSuspense>
                </RouteErrorBoundary>
              }
            />
            <Route
              path="trainings"
              element={
                <RouteErrorBoundary name="Trainings">
                  <PageSuspense>
                    <TrainingsPage />
                  </PageSuspense>
                </RouteErrorBoundary>
              }
            />
            <Route
              path="tasks"
              element={
                <RouteErrorBoundary name="Tasks">
                  <PageSuspense>
                    <TasksPage />
                  </PageSuspense>
                </RouteErrorBoundary>
              }
            />
            <Route
              path="people"
              element={
                <RouteErrorBoundary name="People">
                  <PageSuspense>
                    <PeoplePage />
                  </PageSuspense>
                </RouteErrorBoundary>
              }
            />
            <Route
              path="reports"
              element={
                <RouteErrorBoundary name="Reports">
                  <PageSuspense>
                    <ReportsPage />
                  </PageSuspense>
                </RouteErrorBoundary>
              }
            />
            <Route
              path="settings"
              element={
                <RouteErrorBoundary name="Settings">
                  <PageSuspense>
                    <SettingsPage />
                  </PageSuspense>
                </RouteErrorBoundary>
              }
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  );
}
