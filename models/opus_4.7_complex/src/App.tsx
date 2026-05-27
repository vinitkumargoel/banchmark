// file: src/App.tsx
import { lazy, Suspense, useEffect, type ReactNode } from "react";
import { BrowserRouter, Routes, Route, useLocation, type Location } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { initSystemThemeListener } from "@/stores/uiStore";
import { AppLayout } from "@/components/layout/AppLayout";
import { RouteScaffold } from "@/components/layout/RouteScaffold";
import { Toaster } from "@/components/ui";
import { CommandPalette } from "@/components/command/CommandPalette";
import { ShortcutsDialog } from "@/components/command/ShortcutsDialog";
import { useGlobalShortcuts } from "@/hooks/useGlobalShortcuts";

const Landing = lazy(() => import("@/pages/Landing"));
const Overview = lazy(() => import("@/pages/Overview"));
const Tasks = lazy(() => import("@/pages/Tasks"));
const Frameworks = lazy(() => import("@/pages/Frameworks"));
const FrameworkDetail = lazy(() => import("@/pages/FrameworkDetail"));
const Controls = lazy(() => import("@/pages/Controls"));
const Evidence = lazy(() => import("@/pages/Evidence"));
const Risks = lazy(() => import("@/pages/Risks"));
const Vendors = lazy(() => import("@/pages/Vendors"));
const VendorDetail = lazy(() => import("@/pages/VendorDetail"));
const Audits = lazy(() => import("@/pages/Audits"));
const AuditDetail = lazy(() => import("@/pages/AuditDetail"));
const Incidents = lazy(() => import("@/pages/Incidents"));
const IncidentDetail = lazy(() => import("@/pages/IncidentDetail"));
const Policies = lazy(() => import("@/pages/Policies"));
const Trainings = lazy(() => import("@/pages/Trainings"));
const People = lazy(() => import("@/pages/People"));
const Reports = lazy(() => import("@/pages/Reports"));
const Settings = lazy(() => import("@/pages/Settings"));
const Help = lazy(() => import("@/pages/Help"));
const NotFound = lazy(() => import("@/pages/NotFound"));
const NewControlModal = lazy(() => import("@/pages/modals/NewControlModal"));
const NewRiskModal = lazy(() => import("@/pages/modals/NewRiskModal"));
const NewVendorModal = lazy(() => import("@/pages/modals/NewVendorModal"));

const r = (name: string, el: ReactNode): ReactNode => <RouteScaffold name={name}>{el}</RouteScaffold>;

/** Route-based modals rendered against the real location, over the list page. */
function ModalRoutes() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path="/app/controls/new" element={<NewControlModal />} />
        <Route path="/app/risks/new" element={<NewRiskModal />} />
        <Route path="/app/vendors/new" element={<NewVendorModal />} />
        <Route path="*" element={null} />
      </Routes>
    </Suspense>
  );
}

function AppRoutes() {
  const location = useLocation();
  const background = (location.state as { backgroundLocation?: Location } | null)?.backgroundLocation;
  return (
    <>
    <Routes location={background ?? location}>
      <Route path="/" element={r("Home", <Landing />)} />
      <Route path="/app" element={<AppLayout />}>
        <Route index element={r("Overview", <Overview />)} />
        <Route path="tasks" element={r("Tasks", <Tasks />)} />
        <Route path="frameworks" element={r("Frameworks", <Frameworks />)} />
        <Route path="frameworks/:key" element={r("Framework", <FrameworkDetail />)} />
        <Route path="controls" element={r("Controls", <Controls />)} />
        <Route path="controls/new" element={r("Controls", <Controls />)} />
        <Route path="evidence" element={r("Evidence", <Evidence />)} />
        <Route path="risks" element={r("Risks", <Risks />)} />
        <Route path="risks/new" element={r("Risks", <Risks />)} />
        <Route path="vendors" element={r("Vendors", <Vendors />)} />
        <Route path="vendors/new" element={r("Vendors", <Vendors />)} />
        <Route path="vendors/:id" element={r("Vendor", <VendorDetail />)} />
        <Route path="audits" element={r("Audits", <Audits />)} />
        <Route path="audits/:id" element={r("Audit", <AuditDetail />)} />
        <Route path="incidents" element={r("Incidents", <Incidents />)} />
        <Route path="incidents/:id" element={r("Incident", <IncidentDetail />)} />
        <Route path="policies" element={r("Policies", <Policies />)} />
        <Route path="trainings" element={r("Trainings", <Trainings />)} />
        <Route path="people" element={r("People", <People />)} />
        <Route path="reports" element={r("Reports", <Reports />)} />
        <Route path="settings" element={r("Settings", <Settings />)} />
        <Route path="settings/:panel" element={r("Settings", <Settings />)} />
        <Route path="help" element={r("Help", <Help />)} />
        <Route path="*" element={r("Not found", <NotFound />)} />
      </Route>
      <Route path="*" element={r("Not found", <NotFound />)} />
    </Routes>
    <ModalRoutes />
    </>
  );
}

function GlobalUX() {
  useGlobalShortcuts();
  return (
    <>
      <CommandPalette />
      <ShortcutsDialog />
    </>
  );
}

function App() {
  useEffect(() => initSystemThemeListener(), []);
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <MotionConfig reducedMotion="user">
        <AppRoutes />
        <GlobalUX />
        <Toaster />
      </MotionConfig>
    </BrowserRouter>
  );
}

export default App;
