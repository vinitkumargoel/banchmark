import { createPortal } from "react-dom";
import { useEffect, useRef, type ReactNode } from "react";

export function Portal({ children }: { children: ReactNode }): JSX.Element | null {
  const host = document.body;
  if (!host) return null;
  return createPortal(children, host);
}

export function useOutsidePointerDown(ref: React.RefObject<HTMLElement | null>, onOutside: () => void): void {
  useEffect(() => {
    const listener = (event: PointerEvent): void => {
      const target = event.target as Node | null;
      if (target && ref.current && !ref.current.contains(target)) onOutside();
    };
    window.addEventListener("pointerdown", listener);
    return () => window.removeEventListener("pointerdown", listener);
  }, [onOutside, ref]);
}

export function useInitialFocus(open: boolean, ref: React.RefObject<HTMLElement | null>): void {
  useEffect(() => {
    if (!open) return;
    const element = ref.current?.querySelector<HTMLElement>("input,button,select,textarea,[tabindex]:not([tabindex='-1'])");
    element?.focus();
  }, [open, ref]);
}

export function useRestoreFocus(open: boolean, triggerRef: React.RefObject<HTMLElement | null>): void {
  const lastOpen = useRef(open);
  useEffect(() => {
    if (lastOpen.current && !open) triggerRef.current?.focus();
    lastOpen.current = open;
  }, [open, triggerRef]);
}
