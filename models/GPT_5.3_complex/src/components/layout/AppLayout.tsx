import { motion } from "framer-motion";
import { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { CommandPalette, ShortcutsHelpDialog } from "../command";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { useKeyboardShortcuts, useThemeSync } from "../../hooks";
import { useUiStore } from "../../stores";

export function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const setOpenPalette = useUiStore((state) => state.setCommandPaletteOpen);
  const toggleSidebar = useUiStore((state) => state.toggleSidebar);
  const setOpenDrawer = useUiStore((state) => state.setOpenDrawer);
  useThemeSync();

  useKeyboardShortcuts({
    onShowHelp: () => setHelpOpen(true),
    onToggleSidebar: () => toggleSidebar(),
    onOpenPalette: () => setOpenPalette(true),
    onFocusSearch: () => {
      const search = document.querySelector<HTMLInputElement>("[data-page-search='true']");
      search?.focus();
    },
    onCreate: () => {
      if (location.pathname.includes("/risks")) navigate("/app/risks/new");
      else if (location.pathname.includes("/vendors")) navigate("/app/vendors/new");
      else navigate("/app/controls/new");
    },
    onEsc: () => {
      if (useUiStore.getState().commandPaletteOpen) {
        setOpenPalette(false);
        return;
      }
      if (useUiStore.getState().openDrawer) {
        setOpenDrawer(null);
      }
      if (location.pathname.endsWith("/new")) {
        navigate(location.pathname.replace("/new", ""));
      }
    },
    onNavigate: (path) => navigate(path)
  });

  return (
    <div className="flex min-h-screen">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Sidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />
      <div className="min-w-0 flex-1">
        <Header onToggleMobileSidebar={() => setMobileOpen((prev) => !prev)} />
        <main id="main-content" className="p-4">
          <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.18 }}>
            <Outlet />
          </motion.div>
        </main>
      </div>
      <CommandPalette />
      <ShortcutsHelpDialog open={helpOpen} onClose={() => setHelpOpen(false)} />
    </div>
  );
}
