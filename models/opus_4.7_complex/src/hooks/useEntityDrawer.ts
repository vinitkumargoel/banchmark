// file: src/hooks/useEntityDrawer.ts
import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import type { EntityType } from "@/types/core";

export interface DrawerTarget {
  type: EntityType;
  id: string;
}

/**
 * Drawer open-state encoded in the URL as `?drawer=type:id`. Opening another
 * replaces (single param), Esc/close clears it, and reload restores it.
 */
export function useEntityDrawer(): {
  drawer: DrawerTarget | null;
  open: (type: EntityType, id: string) => void;
  close: () => void;
} {
  const [params, setParams] = useSearchParams();
  const raw = params.get("drawer");
  let drawer: DrawerTarget | null = null;
  if (raw) {
    const idx = raw.indexOf(":");
    if (idx > 0) drawer = { type: raw.slice(0, idx) as EntityType, id: raw.slice(idx + 1) };
  }

  const open = useCallback(
    (type: EntityType, id: string) =>
      setParams((prev) => {
        const next = new URLSearchParams(prev);
        next.set("drawer", `${type}:${id}`);
        return next;
      }),
    [setParams],
  );

  const close = useCallback(
    () =>
      setParams((prev) => {
        const next = new URLSearchParams(prev);
        next.delete("drawer");
        return next;
      }),
    [setParams],
  );

  return { drawer, open, close };
}
