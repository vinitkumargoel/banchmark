// file: src/hooks/useUrlState.ts
import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";

/**
 * Sync a fixed set of list-view keys (search, filters, sort, view mode) to the
 * URL query string. Values equal to their default are omitted to keep URLs
 * clean; unrelated params (e.g. ?drawer=…) are preserved. Reload restores state.
 */
export function useUrlState<K extends string>(
  defaults: Record<K, string>,
): [Record<K, string>, (patch: Partial<Record<K, string>>) => void, () => void] {
  const [params, setParams] = useSearchParams();
  const keys = Object.keys(defaults) as K[];

  const state = useMemo(() => {
    const out = {} as Record<K, string>;
    for (const k of keys) out[k] = params.get(k) ?? defaults[k];
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params, ...keys.map((k) => params.get(k))]);

  const patchState = useCallback(
    (patch: Partial<Record<K, string>>) => {
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          for (const k of Object.keys(patch) as K[]) {
            const value = patch[k];
            if (value === undefined || value === "" || value === defaults[k]) next.delete(k);
            else next.set(k, value);
          }
          return next;
        },
        { replace: true },
      );
    },
    [setParams, defaults],
  );

  const reset = useCallback(() => {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        for (const k of keys) next.delete(k);
        return next;
      },
      { replace: true },
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [setParams]);

  return [state, patchState, reset];
}
