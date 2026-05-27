// file: src/hooks/useDebouncedValue.ts
import { useEffect, useState } from "react";

/** Debounce a fast-changing value (e.g. a search input) by `delay` ms. */
export function useDebouncedValue<T>(value: T, delay = 150): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = window.setTimeout(() => setDebounced(value), delay);
    return () => window.clearTimeout(t);
  }, [value, delay]);
  return debounced;
}
