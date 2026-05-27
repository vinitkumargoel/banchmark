import { useEffect, useRef, useCallback } from 'react';

interface UseKeyboardShortcutOptions {
  keys: string[];
  handler: (e: KeyboardEvent) => void;
  enabled?: boolean;
}

export function useKeyboardShortcut({ keys, handler, enabled = true }: UseKeyboardShortcutOptions) {
  const handlerRef = useRef(handler);
  handlerRef.current = handler;

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!enabled) return;
      const target = e.target as HTMLElement;
      const tag = target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable) {
        if (keys.length === 1 && keys[0] !== 'Escape') return;
      }
      if (keys.length === 1) {
        if (e.key === keys[0] && !e.metaKey && !e.ctrlKey && !e.altKey) {
          e.preventDefault();
          handlerRef.current(e);
        }
      }
    },
    [keys, enabled],
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
}
