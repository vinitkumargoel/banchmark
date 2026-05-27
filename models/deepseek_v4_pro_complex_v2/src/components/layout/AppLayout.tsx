// file: src/components/layout/AppLayout.tsx
import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { CommandPalette } from "../command/CommandPalette";
import { useKeyboardShortcuts } from "../../hooks/useKeyboardShortcuts";
import { SkeletonCard } from "../ui/Skeleton";

export function AppLayout() {
  useKeyboardShortcuts();

  return (
    <div className="flex h-screen overflow-hidden bg-bg-app">
      <a href="#main-content" className="skip-to-content">
        Skip to content
      </a>
      <Sidebar />
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Header />
        <main id="main-content" className="flex-1 overflow-y-auto">
          <Suspense
            fallback={
              <div className="p-6 space-y-4">
                <SkeletonCard rows={5} />
              </div>
            }
          >
            <div style={{ animation: "routeEnter 180ms ease" }}>
              <Outlet />
            </div>
          </Suspense>
        </main>
      </div>
      <CommandPalette />
    </div>
  );
}
