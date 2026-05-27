import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useUiStore } from "@/stores/useUiStore";

function isEditableTarget(target: EventTarget | null): boolean {
  const element = target as HTMLElement | null;
  if (!element) return false;
  return ["INPUT", "TEXTAREA", "SELECT"].includes(element.tagName) || element.isContentEditable;
}

export function useGlobalShortcuts(): void {
  const navigate = useNavigate();
  const location = useLocation();
  const setHelpOpen = useUiStore((state) => state.setHelpOpen);
  const setCommandPaletteOpen = useUiStore((state) => state.setCommandPaletteOpen);
  const setSidebarCollapsed = useUiStore((state) => state.setSidebarCollapsed);
  const sidebarCollapsed = useUiStore((state) => state.sidebarCollapsed);
  const commandPaletteOpen = useUiStore((state) => state.commandPaletteOpen);
  const helpOpen = useUiStore((state) => state.helpOpen);
  const notificationsOpen = useUiStore((state) => state.notificationsOpen);
  const setNotificationsOpen = useUiStore((state) => state.setNotificationsOpen);
  const sidebarMobileOpen = useUiStore((state) => state.sidebarMobileOpen);
  const setSidebarMobileOpen = useUiStore((state) => state.setSidebarMobileOpen);
  const lastKey = useRef<{ key: string; at: number }>({ key: "", at: 0 });

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent): void => {
      if (isEditableTarget(event.target)) return;
      if (event.key === "?") {
        event.preventDefault();
        setHelpOpen(true);
        return;
      }
      if (event.key === "/") {
        const target = document.querySelector<HTMLElement>("[data-page-search]");
        if (target) {
          event.preventDefault();
          target.focus();
        }
        return;
      }
      if (event.key === "[") {
        event.preventDefault();
        setSidebarCollapsed(!sidebarCollapsed);
        return;
      }
      if (event.key === "Escape") {
        if (commandPaletteOpen) setCommandPaletteOpen(false);
        else if (helpOpen) setHelpOpen(false);
        else if (notificationsOpen) setNotificationsOpen(false);
        else if (sidebarMobileOpen) setSidebarMobileOpen(false);
        return;
      }
      const now = Date.now();
      if (lastKey.current.key === "g" && now - lastKey.current.at < 1500) {
        lastKey.current = { key: "", at: 0 };
        const routeMap: Record<string, string> = {
          o: "/app",
          c: "/app/controls",
          r: "/app/risks",
          v: "/app/vendors",
          t: "/app/tasks",
          a: "/app/audits",
          i: "/app/incidents",
          p: "/app/policies",
          s: "/app/settings",
        };
        const destination = routeMap[event.key.toLowerCase()];
        if (destination) {
          event.preventDefault();
          navigate(destination);
        }
        return;
      }
      if (event.key.toLowerCase() === "g") {
        lastKey.current = { key: "g", at: now };
        return;
      }
      if (event.key.toLowerCase() === "c") {
        const path = location.pathname;
        event.preventDefault();
        if (path.startsWith("/app/risks")) navigate("/app/risks/new");
        else if (path.startsWith("/app/vendors")) navigate("/app/vendors/new");
        else navigate("/app/controls/new");
        return;
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandPaletteOpen(true);
        return;
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "p") {
        return;
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [commandPaletteOpen, helpOpen, location.pathname, navigate, notificationsOpen, setCommandPaletteOpen, setHelpOpen, setNotificationsOpen, setSidebarCollapsed, setSidebarMobileOpen, sidebarCollapsed, sidebarMobileOpen]);
}
