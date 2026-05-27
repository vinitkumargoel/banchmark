import { useEffect, type RefObject } from "react";

export function useFocusTrap(ref: RefObject<HTMLElement | null>, enabled: boolean, onEsc?: () => void): void {
  useEffect(() => {
    if (!enabled || !ref.current) {
      return;
    }
    const root = ref.current;
    const selector = [
      "a[href]",
      "button:not([disabled])",
      "textarea:not([disabled])",
      "input:not([disabled])",
      "select:not([disabled])",
      "[tabindex]:not([tabindex='-1'])",
    ].join(",");
    const focusables = () => Array.from(root.querySelectorAll<HTMLElement>(selector));
    const first = focusables()[0];
    first?.focus();
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        onEsc?.();
      }
      if (event.key !== "Tab") return;
      const list = focusables();
      if (list.length === 0) return;
      const current = document.activeElement as HTMLElement | null;
      const index = current ? list.indexOf(current) : -1;
      const nextIndex = event.shiftKey ? (index <= 0 ? list.length - 1 : index - 1) : index === list.length - 1 ? 0 : index + 1;
      event.preventDefault();
      list[nextIndex]?.focus();
    };
    root.addEventListener("keydown", onKeyDown);
    return () => root.removeEventListener("keydown", onKeyDown);
  }, [enabled, onEsc, ref]);
}
