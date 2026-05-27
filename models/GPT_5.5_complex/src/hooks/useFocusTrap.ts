import { useEffect } from "react";
import type { RefObject } from "react";

const focusable = "button,[href],input,select,textarea,[tabindex]:not([tabindex='-1'])";

export function useFocusTrap(ref: RefObject<HTMLElement>, active: boolean, onClose: () => void): void {
  useEffect(() => {
    if (!active) return;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const root = ref.current;
    const first = root?.querySelector<HTMLElement>(focusable);
    first?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
      if (event.key !== "Tab" || !root) return;
      const nodes = Array.from(root.querySelectorAll<HTMLElement>(focusable)).filter((item) => !item.hasAttribute("disabled"));
      const head = nodes[0];
      const tail = nodes[nodes.length - 1];
      if (!head || !tail) return;
      if (event.shiftKey && document.activeElement === head) {
        event.preventDefault();
        tail.focus();
      } else if (!event.shiftKey && document.activeElement === tail) {
        event.preventDefault();
        head.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [active, onClose, ref]);
}
