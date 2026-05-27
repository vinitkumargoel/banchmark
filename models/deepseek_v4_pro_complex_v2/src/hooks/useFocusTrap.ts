// file: src/hooks/useFocusTrap.ts
import { useEffect, useRef, type RefObject } from "react";

export function useFocusTrap(
  containerRef: RefObject<HTMLElement | null>,
  enabled: boolean = true
) {
  const previousActiveElement = useRef<Element | null>(null);

  useEffect(() => {
    if (!enabled || !containerRef.current) return;

    previousActiveElement.current = document.activeElement;

    const el = containerRef.current;
    const focusableSelector =
      'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key !== "Tab") return;

      const focusable = el.querySelectorAll<HTMLElement>(focusableSelector);
      if (focusable.length === 0) {
        e.preventDefault();
        return;
      }

      const first = focusable[0]!;
      const last = focusable[focusable.length - 1]!;

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    // Focus first focusable element
    const first = el.querySelector<HTMLElement>(focusableSelector);
    if (first) first.focus();

    el.addEventListener("keydown", handleKeyDown);
    return () => {
      el.removeEventListener("keydown", handleKeyDown);
      // Restore focus
      if (previousActiveElement.current instanceof HTMLElement) {
        previousActiveElement.current.focus();
      }
    };
  }, [enabled, containerRef]);
}

export function useFocusRestore(open: boolean) {
  const prevFocus = useRef<Element | null>(null);

  useEffect(() => {
    if (open) {
      prevFocus.current = document.activeElement;
    } else if (prevFocus.current instanceof HTMLElement) {
      prevFocus.current.focus();
      prevFocus.current = null;
    }
  }, [open]);
}
