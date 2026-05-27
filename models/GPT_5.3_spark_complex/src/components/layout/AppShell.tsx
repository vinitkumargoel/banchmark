import { Outlet } from 'react-router-dom';
import { useUiStore } from '@/stores/ui';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { ErrorBoundary } from '@/components/layout/RouteErrorBoundary';

export function AppShell() {
  const sidebarCollapsed = useUiStore((state) => state.sidebarCollapsed);
  const mobileOpen = useUiStore((state) => state.isMobileSidebarOpen);
  const togglePalette = useUiStore((state) => state.toggleCommandPalette);
  const setMobile = useUiStore((state) => state.setSidebarOpen);

  return (
    <div className="min-h-screen">
      <a href="#content" className="sr-only focus:not-sr-only">Skip to content</a>
      <div className="flex h-screen overflow-hidden">
        <div
          className="relative hidden md:block"
          style={{ width: sidebarCollapsed ? 56 : 240 }}
          aria-hidden={mobileOpen ? false : undefined}
        >
          <Sidebar />
        </div>
        {mobileOpen ? (
          <>
            <button
              aria-label="Close sidebar"
              className="fixed inset-0 z-30 bg-[var(--bg-overlay)] md:hidden"
              onClick={() => setMobile(false)}
            />
            <div className="fixed left-0 top-0 z-40 h-full">
              <Sidebar />
            </div>
          </>
        ) : null}
        <div className="flex min-w-0 flex-1 flex-col">
          <Header onOpenPalette={() => togglePalette()} />
          <main id="content" className="min-h-0 flex-1 overflow-auto bg-[var(--bg-app)] p-4">
            <ErrorBoundary>
              <Outlet />
            </ErrorBoundary>
          </main>
        </div>
      </div>
    </div>
  );
}
