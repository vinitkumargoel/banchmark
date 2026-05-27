import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";

type ParamValue = string | string[] | null;
type StateMap = Record<string, ParamValue>;

export function useUrlState<T extends StateMap>(defaults: T): [T, (updates: Partial<T>) => void] {
  const [params, setParams] = useSearchParams();

  const state = useMemo(() => {
    const result: StateMap = {};
    for (const key of Object.keys(defaults)) {
      const def = defaults[key] ?? null;
      if (Array.isArray(def)) {
        const vals = params.getAll(key);
        result[key] = vals.length > 0 ? vals : def;
      } else {
        const raw = params.get(key);
        result[key] = raw !== null ? raw : def;
      }
    }
    return result as T;
  }, [params, defaults]);

  const setState = useCallback(
    (updates: Partial<T>) => {
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          for (const [k, v] of Object.entries(updates)) {
            if (v === null || v === undefined || v === "" || (Array.isArray(v) && v.length === 0)) {
              next.delete(k);
            } else if (Array.isArray(v)) {
              next.delete(k);
              for (const item of v) next.append(k, item);
            } else {
              next.set(k, String(v));
            }
          }
          return next;
        },
        { replace: true }
      );
    },
    [setParams]
  );

  return [state, setState];
}
