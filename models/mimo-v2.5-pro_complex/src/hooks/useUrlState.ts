import { useSearchParams } from "react-router-dom";
import { useCallback } from "react";

export function useUrlState<T extends Record<string, string>>(
  defaults: T
): [T, (updates: Partial<T>) => void] {
  const [searchParams, setSearchParams] = useSearchParams();

  const state = {} as T;
  for (const [key, defaultVal] of Object.entries(defaults)) {
    state[key as keyof T] = (searchParams.get(key) ?? defaultVal) as T[keyof T];
  }

  const setState = useCallback(
    (updates: Partial<T>) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        for (const [key, value] of Object.entries(updates)) {
          if (value && value !== defaults[key as keyof T]) {
            next.set(key, value as string);
          } else {
            next.delete(key);
          }
        }
        return next;
      }, { replace: true });
    },
    [setSearchParams, defaults]
  );

  return [state, setState];
}
