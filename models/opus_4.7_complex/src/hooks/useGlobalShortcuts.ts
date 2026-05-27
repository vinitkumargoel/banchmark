// file: src/hooks/useGlobalShortcuts.ts
import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useUiStore } from "@/stores/uiStore";

const GOTO: Record<string, string> = {
  o: "/app", c: "/app/controls", r: "/app/risks", v: "/app/vendors",
  t: "/app/tasks", a: "/app/audits", i: "/app/incidents", p: "/app/policies", s: "/app/settings",
};

/** Global keyboard shortcuts (ignored while typing in a field). */
export function useGlobalShortcuts(): void {
  const navigate = useNavigate();
  const location = useLocation();
  const setPalette = useUiStore((s) => s.setCommandPaletteOpen);
  const setShortcuts = useUiStore((s) => s.setShortcutsOpen);
  const toggleSidebar = useUiStore((s) => s.toggleSidebar);
  const pending = useRef<number>(0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const meta = e.metaKey || e.ctrlKey;
      if (meta && e.key.toLowerCase() === "k") { e.preventDefault(); setPalette(true); return; }

      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
      if (meta || e.altKey) return;

      const now = Date.now();
      if (now - pending.current < 1500) {
        const dest = GOTO[e.key.toLowerCase()];
        pending.current = 0;
        if (dest) { e.preventDefault(); navigate(dest); return; }
      }
      if (e.key === "g") { pending.current = now; return; }
      if (e.key === "?") { e.preventDefault(); setShortcuts(true); return; }
      if (e.key === "/") { e.preventDefault(); document.querySelector<HTMLElement>('input[aria-label="Search"]')?.focus(); return; }
      if (e.key === "[") { e.preventDefault(); toggleSidebar(); return; }
      if (e.key === "c") {
        e.preventDefault();
        const p = location.pathname;
        navigate(p.startsWith("/app/risks") ? "/app/risks/new" : p.startsWith("/app/vendors") ? "/app/vendors/new" : "/app/controls/new");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [navigate, location.pathname, setPalette, setShortcuts, toggleSidebar]);
}
