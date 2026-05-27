import { useEffect, useRef } from 'react';

export interface ShortcutSpec {
  key: string;
  meta?: boolean;
  ctrl?: boolean;
  shift?: boolean;
  repeat?: boolean;
  action: (event: KeyboardEvent) => void;
  preventDefault?: boolean;
}

export function useShortcut(specs: ShortcutSpec[]) {
  const specsRef = useRef(specs);
  specsRef.current = specs;
  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const active = !!target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName);
      const contentEditable = target?.isContentEditable;

      specsRef.current.forEach((spec) => {
        const metaMatch = !!spec.meta === event.metaKey;
        const ctrlMatch = !!spec.ctrl === event.ctrlKey;
        const shiftMatch = !!spec.shift === event.shiftKey;
        const keyMatch = spec.key.toLowerCase() === event.key.toLowerCase();
        const isAllowed = metaMatch && ctrlMatch && shiftMatch && keyMatch;
        if (isAllowed && (!active && !contentEditable || !spec.ctrl)) {
          if (!active || spec.ctrl || spec.meta) {
            spec.action(event);
            if (spec.preventDefault !== false) {
              event.preventDefault();
            }
          }
        }
      });
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);
}
