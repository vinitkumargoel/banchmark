import { useEffect, useRef } from "react";
import type { MutableRefObject } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useUiStore } from "../stores/ui";

export function useKeyboardShortcuts(openHelp: () => void): void {
  const navigate = useNavigate();
  const location = useLocation();
  const setPalette = useUiStore((state) => state.setCommandPaletteOpen);
  const toggleSidebar = useUiStore((state) => state.toggleSidebar);
  const setDrawer = useUiStore((state) => state.setOpenDrawer);
  const sequence = useRef("");

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (isTyping(event.target)) return;
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPalette(true);
      } else if (event.key === "?") {
        openHelp();
      } else if (event.key === "[") {
        toggleSidebar();
      } else if (event.key === "/") {
        event.preventDefault();
        document.querySelector<HTMLInputElement>("[data-page-search]")?.focus();
      } else if (event.key === "Escape") {
        setDrawer(null);
        setPalette(false);
      } else if (event.key.toLowerCase() === "c") {
        navigate(createPath(location.pathname));
      } else {
        handleGo(event.key.toLowerCase(), sequence, navigate);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [location.pathname, navigate, openHelp, setDrawer, setPalette, toggleSidebar]);
}

function isTyping(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName) || target.isContentEditable;
}

function createPath(pathname: string): string {
  if (pathname.startsWith("/app/risks")) return "/app/risks/new";
  if (pathname.startsWith("/app/vendors")) return "/app/vendors/new";
  return "/app/controls/new";
}

function handleGo(key: string, sequence: MutableRefObject<string>, navigate: (path: string) => void): void {
  const routes: Record<string, string> = { o: "/app", c: "/app/controls", r: "/app/risks", v: "/app/vendors", t: "/app/tasks", a: "/app/audits", i: "/app/incidents", p: "/app/policies", s: "/app/settings" };
  if (key === "g") {
    sequence.current = "g";
    window.setTimeout(() => {
      sequence.current = "";
    }, 1500);
    return;
  }
  if (sequence.current === "g" && routes[key]) {
    navigate(routes[key]);
    sequence.current = "";
  }
}
