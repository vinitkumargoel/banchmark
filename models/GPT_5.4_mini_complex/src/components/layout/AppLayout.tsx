import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import { SkipLink } from "./SkipLink";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { useUiStore } from "@/stores/useUiStore";
import { ToastProvider } from "@/components/ui";
import { CommandPalette } from "@/components/command/CommandPalette";
import { ShortcutsDialog } from "@/components/command/ShortcutsDialog";
import { useGlobalShortcuts } from "@/hooks/useGlobalShortcuts";

export function AppLayout(): JSX.Element {
  const theme = useUiStore((state) => state.theme);
  const setResolvedTheme = useUiStore((state) => state.setResolvedTheme);
  const density = useUiStore((state) => state.density);
  const collapsed = useUiStore((state) => state.sidebarCollapsed);
  useGlobalShortcuts();

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = (): void => {
      const resolved = theme === "system" ? (media.matches ? "dark" : "light") : theme;
      document.documentElement.dataset.theme = resolved;
      document.documentElement.dataset.density = density;
      setResolvedTheme(resolved);
    };
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, [density, setResolvedTheme, theme]);

  useEffect(() => {
    document.documentElement.dataset.density = density;
  }, [density]);

  useEffect(() => {
    document.documentElement.style.setProperty("--sidebar-width", collapsed ? "56px" : "15rem");
  }, [collapsed]);

  return <div className="app-shell min-h-screen bg-[var(--bg-app)] text-[var(--text-primary)]"><SkipLink /><Sidebar /><Header /><main id="main-content" className="min-h-screen px-3 pb-8 pt-16 sm:pl-[var(--sidebar-width)]"><div className="mx-auto max-w-[1600px]"><Outlet /></div></main><ToastProvider /><CommandPalette /><ShortcutsDialog /></div>;
}
