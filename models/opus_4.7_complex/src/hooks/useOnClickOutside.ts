// file: src/hooks/useOnClickOutside.ts
import { useEffect, useRef } from "react";

/**
 * Invoke `handler` when a pointerdown occurs outside every provided ref.
 * Accepts one ref or several (e.g. a popover trigger + its floating panel).
 */
export function useOnClickOutside(
  refs: React.RefObject<HTMLElement | null> | Array<React.RefObject<HTMLElement | null>>,
  handler: (e: PointerEvent) => void,
  active = true,
): void {
  const handlerRef = useRef(handler);
  handlerRef.current = handler;

  useEffect(() => {
    if (!active) return;
    const list = Array.isArray(refs) ? refs : [refs];
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      for (const ref of list) {
        if (ref.current && ref.current.contains(target)) return;
      }
      handlerRef.current(e);
    };
    document.addEventListener("pointerdown", onPointerDown, true);
    return () => document.removeEventListener("pointerdown", onPointerDown, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);
}
