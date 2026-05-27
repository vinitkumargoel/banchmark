// file: src/hooks/useMediaQuery.ts
import { useSyncExternalStore } from "react";

/** Subscribe to a CSS media query; re-renders on match changes. */
export function useMediaQuery(query: string): boolean {
  const subscribe = (onChange: () => void): (() => void) => {
    const mql = window.matchMedia(query);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  };
  const getSnapshot = (): boolean => window.matchMedia(query).matches;
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}

/** True below the `lg` breakpoint (mobile / narrow). */
export function useIsMobile(): boolean {
  return useMediaQuery("(max-width: 1023px)");
}
