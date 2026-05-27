import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useUiStore } from './stores/useUiStore';
import { ErrorBoundary } from './components/layout/ErrorBoundary';
import { AppLayout } from './components/layout/AppLayout';
import { Skeleton } from './components/ui/Skeleton';

const Overview = lazy(() => import('./pages/Overview'));
const Frameworks = lazy(() => import('./pages/Frameworks'));
const Controls = lazy(() => import('./pages/Controls'));
const Evidence = lazy(() => import('./pages/Evidence'));
const Risks = lazy(() => import('./pages/Risks'));
const Vendors = lazy(() => import('./pages/Vendors'));
const Audits = lazy(() => import('./pages/Audits'));
const Incidents = lazy(() => import('./pages/Incidents'));
const Policies = lazy(() => import('./pages/Policies'));
const Trainings = lazy(() => import('./pages/Trainings'));
const Tasks = lazy(() => import('./pages/Tasks'));
const People = lazy(() => import('./pages/People'));
const Reports = lazy(() => import('./pages/Reports'));
const Settings = lazy(() => import('./pages/Settings'));
const Help = lazy(() => import('./pages/Help'));
const Landing = lazy(() => import('./pages/Landing'));

function PageLoader() {
  return (
    <div className="p-6 space-y-4">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-4 w-96" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-24 rounded-lg" />
        ))}
      </div>
    </div>
  );
}

function App() {
  const resolveTheme = useUiStore((s) => s.resolveTheme);
  const density = useUiStore((s) => s.density);

  useEffect(() => {
    resolveTheme();
  }, [resolveTheme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-density', density);
  }, [density]);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <ErrorBoundary routeName="Landing">
            <Suspense fallback={<PageLoader />}>
              <Landing />
            </Suspense>
          </ErrorBoundary>
        }
      />
      <Route path="/app" element={<AppLayout />}>
        <Route index element={<ErrorBoundary routeName="Overview"><Suspense fallback={<PageLoader />}><Overview /></Suspense></ErrorBoundary>} />
        <Route path="frameworks" element={<ErrorBoundary routeName="Frameworks"><Suspense fallback={<PageLoader />}><Frameworks /></Suspense></ErrorBoundary>} />
        <Route path="controls" element={<ErrorBoundary routeName="Controls"><Suspense fallback={<PageLoader />}><Controls /></Suspense></ErrorBoundary>} />
        <Route path="evidence" element={<ErrorBoundary routeName="Evidence"><Suspense fallback={<PageLoader />}><Evidence /></Suspense></ErrorBoundary>} />
        <Route path="risks" element={<ErrorBoundary routeName="Risks"><Suspense fallback={<PageLoader />}><Risks /></Suspense></ErrorBoundary>} />
        <Route path="vendors" element={<ErrorBoundary routeName="Vendors"><Suspense fallback={<PageLoader />}><Vendors /></Suspense></ErrorBoundary>} />
        <Route path="audits" element={<ErrorBoundary routeName="Audits"><Suspense fallback={<PageLoader />}><Audits /></Suspense></ErrorBoundary>} />
        <Route path="incidents" element={<ErrorBoundary routeName="Incidents"><Suspense fallback={<PageLoader />}><Incidents /></Suspense></ErrorBoundary>} />
        <Route path="policies" element={<ErrorBoundary routeName="Policies"><Suspense fallback={<PageLoader />}><Policies /></Suspense></ErrorBoundary>} />
        <Route path="trainings" element={<ErrorBoundary routeName="Trainings"><Suspense fallback={<PageLoader />}><Trainings /></Suspense></ErrorBoundary>} />
        <Route path="tasks" element={<ErrorBoundary routeName="Tasks"><Suspense fallback={<PageLoader />}><Tasks /></Suspense></ErrorBoundary>} />
        <Route path="people" element={<ErrorBoundary routeName="People"><Suspense fallback={<PageLoader />}><People /></Suspense></ErrorBoundary>} />
        <Route path="reports" element={<ErrorBoundary routeName="Reports"><Suspense fallback={<PageLoader />}><Reports /></Suspense></ErrorBoundary>} />
        <Route path="settings" element={<ErrorBoundary routeName="Settings"><Suspense fallback={<PageLoader />}><Settings /></Suspense></ErrorBoundary>} />
        <Route path="help" element={<ErrorBoundary routeName="Help"><Suspense fallback={<PageLoader />}><Help /></Suspense></ErrorBoundary>} />
        <Route path="*" element={<Navigate to="/app" replace />} />
      </Route>
    </Routes>
  );
}

export default App;
