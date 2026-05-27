// file: src/hooks/useTableSelection.ts
import { useCallback, useMemo, useRef, useState } from "react";

export interface ClickModifiers {
  shiftKey: boolean;
  metaKey: boolean;
  ctrlKey: boolean;
}

export interface TableSelection {
  selected: Set<string>;
  isSelected: (id: string) => boolean;
  toggleRow: (index: number, ids: string[], mods: ClickModifiers) => void;
  toggleAll: (ids: string[]) => void;
  clear: () => void;
  count: number;
}

/**
 * Multi-select with shift-click range and ⌘/Ctrl-click add-remove, mirroring
 * native list selection. `ids` is the current (filtered) row order.
 */
export function useTableSelection(): TableSelection {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const lastIndex = useRef<number | null>(null);

  const toggleRow = useCallback((index: number, ids: string[], mods: ClickModifiers) => {
    setSelected((prev) => {
      const next = new Set(prev);
      const id = ids[index];
      if (id === undefined) return prev;
      if (mods.shiftKey && lastIndex.current !== null) {
        const [a, b] = [lastIndex.current, index].sort((x, y) => x - y);
        for (let i = a!; i <= b!; i++) {
          const rid = ids[i];
          if (rid) next.add(rid);
        }
      } else if (mods.metaKey || mods.ctrlKey) {
        next.has(id) ? next.delete(id) : next.add(id);
      } else {
        next.has(id) ? next.delete(id) : next.add(id);
      }
      lastIndex.current = index;
      return next;
    });
  }, []);

  const toggleAll = useCallback((ids: string[]) => {
    setSelected((prev) => (ids.every((id) => prev.has(id)) ? new Set() : new Set(ids)));
  }, []);

  const clear = useCallback(() => setSelected(new Set()), []);
  const isSelected = useCallback((id: string) => selected.has(id), [selected]);

  return useMemo(
    () => ({ selected, isSelected, toggleRow, toggleAll, clear, count: selected.size }),
    [selected, isSelected, toggleRow, toggleAll, clear],
  );
}
