import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useUiStore } from "../stores/uiStore";

const G_ROUTES: Record<string, string> = {
  d: "/app/overview",
  c: "/app/controls",
  r: "/app/risks",
  v: "/app/vendors",
  a: "/app/audits",
  i: "/app/incidents",
  p: "/app/policies",
  t: "/app/tasks",
  e: "/app/evidence",
  u: "/app/people",
};

export function useGlobalShortcuts() {
  const navigate = useNavigate();
  const { openCommandPalette, commandPaletteOpen } = useUiStore();
  const gPressed = useRef(false);
  const gTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement;
      const isInput = target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable;

      // ⌘K — command palette
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        openCommandPalette();
        return;
      }

      if (isInput || commandPaletteOpen) return;

      // G + letter nav
      if (e.key === "g" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        gPressed.current = true;
        if (gTimeout.current) clearTimeout(gTimeout.current);
        gTimeout.current = setTimeout(() => { gPressed.current = false; }, 800);
        return;
      }

      if (gPressed.current) {
        const route = G_ROUTES[e.key.toLowerCase()];
        if (route) {
          e.preventDefault();
          gPressed.current = false;
          if (gTimeout.current) clearTimeout(gTimeout.current);
          navigate(route);
        }
        return;
      }

      // ? — show shortcuts (navigate to settings shortcuts panel)
      if (e.key === "?" && !e.shiftKey) {
        e.preventDefault();
        navigate("/app/settings");
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      if (gTimeout.current) clearTimeout(gTimeout.current);
    };
  }, [navigate, openCommandPalette, commandPaletteOpen]);
}
