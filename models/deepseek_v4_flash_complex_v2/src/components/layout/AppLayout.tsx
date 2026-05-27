/* file: src/components/layout/AppLayout.tsx */

import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar.tsx';
import { Header } from './Header.tsx';
import { CommandPalette } from '../command/CommandPalette.tsx';
import { Skeleton } from '../ui/Skeleton.tsx';
import { ToastContainer } from '../ui/Toast.tsx';
import { ErrorBoundary } from './ErrorBoundary.tsx';

export function AppLayout() {
  return (
    <div className="flex h-screen overflow-hidden bg-[var(--bg-app)]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="flex-1 overflow-y-auto">
          <ErrorBoundary>
            <Suspense
              fallback={
                <div className="p-6 space-y-4">
                  <Skeleton variant="rectangular" height="32px" width="200px" />
                  <Skeleton variant="rectangular" height="80px" />
                  <Skeleton variant="rectangular" height="200px" />
                </div>
              }
            >
              <Outlet />
            </Suspense>
          </ErrorBoundary>
        </main>
      </div>
      <ToastContainer />
      <CommandPalette />
    </div>
  );
}