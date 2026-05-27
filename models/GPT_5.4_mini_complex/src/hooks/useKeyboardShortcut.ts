import { useEffect } from "react";

type ShortcutHandler = (event: KeyboardEvent) => void;

export function useKeyboardShortcut(handler: ShortcutHandler, enabled = true): void {
  useEffect(() => {
    if (!enabled) return;
    const listener = (event: KeyboardEvent): void => handler(event);
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, [enabled, handler]);
}
