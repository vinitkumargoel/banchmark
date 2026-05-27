import { motion } from "framer-motion";
import { useCallback, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { CommandPalette } from "../command/CommandPalette";
import { Dialog, KbdHint, ToastProvider } from "../ui";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { useKeyboardShortcuts } from "../../hooks/useKeyboardShortcuts";
import { useThemeEffects } from "../../hooks/useThemeEffects";
import { useUiStore } from "../../stores/ui";

export function AppLayout() {
  useThemeEffects();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [help, setHelp] = useState(false);
  const collapsed = useUiStore((state) => state.sidebarCollapsed);
  const openHelp = useCallback(() => setHelp(true), []);
  useKeyboardShortcuts(openHelp);
  const location = useLocation();
  return (
    <div>
      <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[80] focus:rounded focus:bg-[var(--accent)] focus:px-3 focus:py-2 focus:text-[var(--accent-fg)]">Skip to content</a>
      {mobileOpen ? <button aria-label="Close navigation backdrop" className="fixed inset-0 z-20 bg-[var(--bg-overlay)] md:hidden" onClick={() => setMobileOpen(false)} /> : null}
      <Sidebar mobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />
      <div className={collapsed ? "md:pl-14" : "md:pl-60"}>
        <Header onMenu={() => setMobileOpen(true)} />
        <motion.main id="content" key={location.pathname} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.18 }} className="app-main min-h-[calc(100vh-56px)] p-4 md:p-6">
          <Outlet />
        </motion.main>
      </div>
      <CommandPalette />
      <ToastProvider />
      <Dialog open={help} title="Keyboard shortcuts" onClose={() => setHelp(false)}>
        <div className="grid gap-3 text-sm">
          <Shortcut keys="⌘K / Ctrl K" label="Open command palette" />
          <Shortcut keys="?" label="Open shortcuts help" />
          <Shortcut keys="g then o/c/r/v/t/a/i/p/s" label="Jump to Overview, Controls, Risks, Vendors, Tasks, Audits, Incidents, Policies, Settings" />
          <Shortcut keys="c" label="Create in current context" />
          <Shortcut keys="/" label="Focus page search" />
          <Shortcut keys="[" label="Toggle sidebar" />
          <Shortcut keys="Esc" label="Close top overlay" />
        </div>
      </Dialog>
    </div>
  );
}

function Shortcut({ keys, label }: { keys: string; label: string }) {
  return <div className="flex items-center justify-between gap-4"><span>{label}</span><KbdHint>{keys}</KbdHint></div>;
}
