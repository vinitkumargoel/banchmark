import { useEffect, useCallback } from "react";

interface ShortcutOptions {
  key: string;
  metaKey?: boolean;
  ctrlKey?: boolean;
  shiftKey?: boolean;
  altKey?: boolean;
  enabled?: boolean;
  preventDefault?: boolean;
}

export function useKeyboardShortcut(
  options: ShortcutOptions,
  callback: (e: KeyboardEvent) => void
) {
  const { key, metaKey = false, ctrlKey = false, shiftKey = false, altKey = false, enabled = true, preventDefault = true } = options;

  const handler = useCallback(
    (e: KeyboardEvent) => {
      if (!enabled) return;
      if (e.key !== key) return;
      if (metaKey && !e.metaKey) return;
      if (ctrlKey && !e.ctrlKey) return;
      if (shiftKey && !e.shiftKey) return;
      if (altKey && !e.altKey) return;
      if (metaKey === false && e.metaKey) return;
      if (ctrlKey === false && e.ctrlKey && !metaKey) return;

      if (preventDefault) e.preventDefault();
      callback(e);
    },
    [enabled, key, metaKey, ctrlKey, shiftKey, altKey, preventDefault, callback]
  );

  useEffect(() => {
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [handler]);
}
