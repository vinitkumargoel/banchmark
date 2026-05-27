import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { SkipToContent } from "./SkipToContent";
import { useUiStore } from "../../stores/ui-store";
import clsx from "clsx";

export function AppLayout() {
  const sidebarCollapsed = useUiStore((s) => s.sidebarCollapsed);

  return (
    <div className="flex h-screen overflow-hidden bg-[var(--bg-app)]">
      <SkipToContent />

      {/* Mobile overlay */}
      {!sidebarCollapsed && (
        <div
          className="fixed inset-0 bg-[var(--bg-overlay)] z-30 lg:hidden"
          onClick={() => useUiStore.getState().setSidebarCollapsed(true)}
        />
      )}

      {/* Sidebar */}
      <div className={clsx(
        "fixed lg:relative z-40 h-full transition-transform duration-150 lg:transition-none",
        sidebarCollapsed ? "-translate-x-full lg:translate-x-0" : "translate-x-0"
      )}>
        <Sidebar />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header />
        <main
          id="main-content"
          data-main-content
          className="flex-1 overflow-y-auto"
          tabIndex={-1}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
