// file: src/hooks/useAnchoredPosition.ts
import { useLayoutEffect, useState } from "react";

export type Placement = "bottom-start" | "bottom-end" | "bottom" | "top-start" | "top-end" | "top";

interface Pos {
  top: number;
  left: number;
  ready: boolean;
}

/**
 * Position a fixed floating element relative to an anchor, with viewport
 * clamping. Recomputes on open, scroll and resize. Used by Popover/Menu/Tooltip.
 */
export function useAnchoredPosition(
  anchorRef: React.RefObject<HTMLElement | null>,
  floatingRef: React.RefObject<HTMLElement | null>,
  open: boolean,
  placement: Placement = "bottom-start",
  gap = 6,
): Pos {
  const [pos, setPos] = useState<Pos>({ top: 0, left: 0, ready: false });

  useLayoutEffect(() => {
    if (!open) {
      setPos((p) => (p.ready ? { ...p, ready: false } : p));
      return;
    }
    const update = () => {
      const a = anchorRef.current?.getBoundingClientRect();
      if (!a) return;
      const f = floatingRef.current?.getBoundingClientRect();
      const fw = f?.width ?? 0;
      const fh = f?.height ?? 0;
      let top = placement.startsWith("top") ? a.top - gap - fh : a.bottom + gap;
      let left = a.left;
      if (placement.endsWith("end")) left = a.right - fw;
      else if (placement === "bottom" || placement === "top") left = a.left + a.width / 2 - fw / 2;
      left = Math.max(8, Math.min(left, window.innerWidth - fw - 8));
      top = Math.max(8, Math.min(top, window.innerHeight - fh - 8));
      setPos({ top, left, ready: true });
    };
    update();
    window.addEventListener("scroll", update, true);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update, true);
      window.removeEventListener("resize", update);
    };
  }, [open, placement, gap, anchorRef, floatingRef]);

  return pos;
}
