import { useState, useEffect, Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { ToastContainer } from '../ui/Toast';
import { useUiStore } from '../../stores/useUiStore';
import { useKeyboardShortcut } from '../../hooks/useKeyboardShortcut';

export function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const toggleSidebar = useUiStore((s) => s.toggleSidebar);

  // Close mobile sidebar on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Keyboard shortcuts
  useKeyboardShortcut({ keys: ['['], handler: toggleSidebar });
  useKeyboardShortcut({ keys: ['/'], handler: () => {
    const searchInput = document.querySelector<HTMLInputElement>('[data-search-input]');
    searchInput?.focus();
  }});

  return (
    <div className="flex h-screen overflow-hidden">
      <a href="#main-content" className="skip-to-content">
        Skip to content
      </a>

      <Sidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header onMenuClick={() => setMobileOpen(!mobileOpen)} />

        <main id="main-content" className="flex-1 overflow-y-auto">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18 }}
            className="h-full"
          >
            <Suspense
              fallback={
                <div className="p-6 space-y-4">
                  <div className="h-8 w-48 rounded-[6px] bg-[var(--bg-surface-2)] animate-pulse" />
                  <div className="h-4 w-96 rounded-[6px] bg-[var(--bg-surface-2)] animate-pulse" />
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="h-24 rounded-lg bg-[var(--bg-surface-2)] animate-pulse" />
                    ))}
                  </div>
                </div>
              }
            >
              <Outlet />
            </Suspense>
          </motion.div>
        </main>
      </div>

      <ToastContainer />
    </div>
  );
}
