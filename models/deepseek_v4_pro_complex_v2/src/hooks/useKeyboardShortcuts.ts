// file: src/hooks/useKeyboardShortcuts.ts
import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useUiStore } from "../stores/useUiStore";

type KeySeqState = { key: string | null; timer: ReturnType<typeof setTimeout> | null };

let keySeq: KeySeqState = { key: null, timer: null };

export function useKeyboardShortcuts() {
  const navigate = useNavigate();
  const location = useLocation();
  const setCommandPaletteOpen = useUiStore((s) => s.setCommandPaletteOpen);
  const toggleSidebar = useUiStore((s) => s.toggleSidebar);
  const theme = useUiStore((s) => s.theme);
  const setTheme = useUiStore((s) => s.setTheme);
  const density = useUiStore((s) => s.density);
  const setDensity = useUiStore((s) => s.setDensity);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const isInput = target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT" || target.isContentEditable;

      // ⌘K / Ctrl+K — open command palette (works everywhere)
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setCommandPaletteOpen(true);
        return;
      }

      // Don't process other shortcuts when in inputs
      if (isInput) return;

      // ? — open shortcuts help (handled in CommandPalette)
      if (e.key === "?" && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        setCommandPaletteOpen(true);
        return;
      }

      // Esc — close command palette (handled by CommandPalette)
      // / — focus page search
      if (e.key === "/" && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        const searchInput = document.querySelector<HTMLInputElement>('[data-page-search]');
        searchInput?.focus();
        return;
      }

      // [ — toggle sidebar
      if (e.key === "[" && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        toggleSidebar();
        return;
      }

      // g then key — navigation (two-key sequence, 1.5s window)
      const navMap: Record<string, string> = {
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

      if (e.key === "g" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        if (keySeq.timer) clearTimeout(keySeq.timer);
        keySeq = { key: "g", timer: setTimeout(() => { keySeq = { key: null, timer: null }; }, 1500) };
        return;
      }

      if (keySeq.key === "g" && navMap[e.key]) {
        e.preventDefault();
        if (keySeq.timer) clearTimeout(keySeq.timer);
        keySeq = { key: null, timer: null };
        navigate(navMap[e.key]!);
        return;
      }

      // c — context-aware create
      if (e.key === "c" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        const path = location.pathname;
        if (path.includes("/controls")) navigate("/app/controls/new", { state: { backgroundLocation: location } });
        else if (path.includes("/risks")) navigate("/app/risks/new", { state: { backgroundLocation: location } });
        else navigate("/app/controls/new", { state: { backgroundLocation: location } });
        return;
      }

      // t t — toggle theme
      if (e.key === "t" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        if (keySeq.key === "t" && keySeq.timer) {
          clearTimeout(keySeq.timer);
          keySeq = { key: null, timer: null };
          setTheme(theme === "dark" ? "light" : theme === "light" ? "system" : "dark");
          return;
        }
        if (keySeq.timer) clearTimeout(keySeq.timer);
        keySeq = { key: "t", timer: setTimeout(() => { keySeq = { key: null, timer: null }; }, 800) };
        return;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [navigate, location, setCommandPaletteOpen, toggleSidebar, theme, setTheme, density, setDensity]);
}
