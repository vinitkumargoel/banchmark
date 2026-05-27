import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

export function useUrlState<T extends Record<string, string>>(defaults: T) {
  const [params, setParams] = useSearchParams();

  const state = useMemo(
    () =>
      Object.entries(defaults).reduce<T>((accumulator, [key, value]) => {
        accumulator[key as keyof T] = (params.get(key) ?? value) as T[keyof T];
        return accumulator;
      }, { ...defaults }),
    [defaults, params],
  );

  const setState = (patch: Partial<T>) => {
    const next = new URLSearchParams(params);
    for (const [key, value] of Object.entries(patch)) {
      if (!value) next.delete(key);
      else next.set(key, value);
    }
    setParams(next, { replace: true });
  };

  return [state, setState] as const;
}
