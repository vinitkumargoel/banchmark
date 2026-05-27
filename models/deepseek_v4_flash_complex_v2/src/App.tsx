/* file: src/App.tsx */

import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout.tsx';
import { Skeleton } from './components/ui/Skeleton.tsx';
import { ToastContainer } from './components/ui/Toast.tsx';

const OverviewPage = lazy(() => import('./pages/OverviewPage.tsx'));
const ControlsPage = lazy(() => import('./pages/ControlsPage.tsx'));
const RisksPage = lazy(() => import('./pages/RisksPage.tsx'));
const VendorsPage = lazy(() => import('./pages/VendorsPage.tsx'));
const AuditsPage = lazy(() => import('./pages/AuditsPage.tsx'));
const IncidentsPage = lazy(() => import('./pages/IncidentsPage.tsx'));
const PoliciesPage = lazy(() => import('./pages/PoliciesPage.tsx'));
const TrainingsPage = lazy(() => import('./pages/TrainingsPage.tsx'));
const PeoplePage = lazy(() => import('./pages/PeoplePage.tsx'));
const ReportsPage = lazy(() => import('./pages/ReportsPage.tsx'));
const SettingsPage = lazy(() => import('./pages/SettingsPage.tsx'));
const EvidencePage = lazy(() => import('./pages/EvidencePage.tsx'));
const FrameworksPage = lazy(() => import('./pages/FrameworksPage.tsx'));
const FrameworksDetailPage = lazy(() => import('./pages/FrameworksDetailPage.tsx'));
const TasksPage = lazy(() => import('./pages/TasksPage.tsx'));
const LandingPage = lazy(() => import('./pages/LandingPage.tsx'));

function PageSkeleton() {
  return (
    <div className="p-6 space-y-4">
      <Skeleton variant="rectangular" height="32px" width="200px" />
      <Skeleton variant="rectangular" height="80px" />
      <Skeleton variant="rectangular" height="200px" />
    </div>
  );
}

function AppContent() {
  const location = useLocation();

  return (
    <>
      <Routes location={location}>
        <Route path="/" element={<Suspense fallback={<PageSkeleton />}><LandingPage /></Suspense>} />
        <Route path="/app" element={<AppLayout />}>
          <Route index element={<Suspense fallback={<PageSkeleton />}><OverviewPage /></Suspense>} />
          <Route path="controls" element={<Suspense fallback={<PageSkeleton />}><ControlsPage /></Suspense>} />
          <Route path="evidence" element={<Suspense fallback={<PageSkeleton />}><EvidencePage /></Suspense>} />
          <Route path="risks" element={<Suspense fallback={<PageSkeleton />}><RisksPage /></Suspense>} />
          <Route path="frameworks" element={<Suspense fallback={<PageSkeleton />}><FrameworksPage /></Suspense>} />
          <Route path="frameworks/:key" element={<Suspense fallback={<PageSkeleton />}><FrameworksDetailPage /></Suspense>} />
          <Route path="vendors" element={<Suspense fallback={<PageSkeleton />}><VendorsPage /></Suspense>} />
          <Route path="vendors/:id" element={<Suspense fallback={<PageSkeleton />}><VendorsPage /></Suspense>} />
          <Route path="audits" element={<Suspense fallback={<PageSkeleton />}><AuditsPage /></Suspense>} />
          <Route path="audits/:id" element={<Suspense fallback={<PageSkeleton />}><AuditsPage /></Suspense>} />
          <Route path="incidents" element={<Suspense fallback={<PageSkeleton />}><IncidentsPage /></Suspense>} />
          <Route path="incidents/:id" element={<Suspense fallback={<PageSkeleton />}><IncidentsPage /></Suspense>} />
          <Route path="policies" element={<Suspense fallback={<PageSkeleton />}><PoliciesPage /></Suspense>} />
          <Route path="trainings" element={<Suspense fallback={<PageSkeleton />}><TrainingsPage /></Suspense>} />
          <Route path="tasks" element={<Suspense fallback={<PageSkeleton />}><TasksPage /></Suspense>} />
          <Route path="people" element={<Suspense fallback={<PageSkeleton />}><PeoplePage /></Suspense>} />
          <Route path="reports" element={<Suspense fallback={<PageSkeleton />}><ReportsPage /></Suspense>} />
          <Route path="settings" element={<Suspense fallback={<PageSkeleton />}><SettingsPage /></Suspense>} />
        </Route>
      </Routes>
      <ToastContainer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}