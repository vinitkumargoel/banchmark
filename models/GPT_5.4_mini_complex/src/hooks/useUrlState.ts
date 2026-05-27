import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

export function useUrlState<T extends Record<string, string>>(defaults: T): [T, (patch: Partial<T>) => void] {
  const [searchParams, setSearchParams] = useSearchParams();
  const state = useMemo(() => {
    const current = { ...defaults };
    Object.keys(defaults).forEach((key) => {
      const value = searchParams.get(key);
      if (value !== null) current[key as keyof T] = value as T[keyof T];
    });
    return current;
  }, [defaults, searchParams]);
  const update = (patch: Partial<T>): void => {
    const next = new URLSearchParams(searchParams);
    Object.entries(patch).forEach(([key, value]) => {
      if (!value) next.delete(key);
      else next.set(key, value);
    });
    setSearchParams(next, { replace: true });
  };
  return [state, update];
}
