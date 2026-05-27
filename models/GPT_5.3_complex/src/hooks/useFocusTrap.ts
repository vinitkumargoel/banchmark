import { useEffect } from "react";
import type { RefObject } from "react";

const selector =
  "a[href],button:not([disabled]),textarea:not([disabled]),input:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex='-1'])";

export function useFocusTrap(open: boolean, container: RefObject<HTMLElement>, onClose?: () => void): void {
  useEffect(() => {
    if (!open || !container.current) {
      return;
    }
    const root = container.current;
    const previous = document.activeElement as HTMLElement | null;
    const focusables = Array.from(root.querySelectorAll<HTMLElement>(selector));
    focusables[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose?.();
      }
      if (event.key !== "Tab") {
        return;
      }
      const nodes = Array.from(root.querySelectorAll<HTMLElement>(selector));
      if (nodes.length === 0) {
        event.preventDefault();
        return;
      }
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      previous?.focus();
    };
  }, [open, container, onClose]);
}
