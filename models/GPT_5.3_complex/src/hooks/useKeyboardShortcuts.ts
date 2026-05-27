import { useEffect, useRef } from "react";

interface ShortcutHandlers {
  onShowHelp: () => void;
  onToggleSidebar: () => void;
  onOpenPalette: () => void;
  onFocusSearch: () => void;
  onCreate: () => void;
  onEsc: () => void;
  onNavigate: (path: string) => void;
}

const goMap: Record<string, string> = {
  o: "/app",
  c: "/app/controls",
  r: "/app/risks",
  v: "/app/vendors",
  t: "/app/tasks",
  a: "/app/audits",
  i: "/app/incidents",
  p: "/app/policies",
  s: "/app/settings"
};

function isEditable(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName.toLowerCase();
  return tag === "input" || tag === "textarea" || target.isContentEditable;
}

export function useKeyboardShortcuts(handlers: ShortcutHandlers): void {
  const pendingGo = useRef(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const withMeta = event.metaKey || event.ctrlKey;
      if (withMeta && event.key.toLowerCase() === "k") {
        event.preventDefault();
        handlers.onOpenPalette();
        return;
      }
      if (isEditable(event.target)) {
        if (event.key === "Escape") {
          handlers.onEsc();
        }
        return;
      }
      if (event.key === "?") {
        event.preventDefault();
        handlers.onShowHelp();
        return;
      }
      if (event.key === "/") {
        event.preventDefault();
        handlers.onFocusSearch();
        return;
      }
      if (event.key === "[") {
        event.preventDefault();
        handlers.onToggleSidebar();
        return;
      }
      if (event.key === "c") {
        handlers.onCreate();
      }
      if (event.key === "Escape") {
        handlers.onEsc();
      }
      if (pendingGo.current) {
        const next = goMap[event.key];
        if (next) {
          handlers.onNavigate(next);
          pendingGo.current = false;
          if (timer.current) {
            window.clearTimeout(timer.current);
          }
        }
        return;
      }
      if (event.key === "g") {
        pendingGo.current = true;
        timer.current = window.setTimeout(() => {
          pendingGo.current = false;
        }, 1500);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [handlers]);
}
