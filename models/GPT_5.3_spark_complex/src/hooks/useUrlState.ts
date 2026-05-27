import { useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export function useUrlState<T extends Record<string, string | string[]>>(initial: T) {
  const navigate = useNavigate();
  const location = useLocation();
  const params = new URLSearchParams(location.search);

  const state = useMemo(() => {
    const out = { ...initial } as T;
    (Object.keys(initial) as Array<keyof T>).forEach((key) => {
      const raw = params.getAll(String(key));
      if (raw.length > 1) {
        const typed = initial[key];
        out[key] = (Array.isArray(typed) ? raw : raw[0] ?? '') as T[keyof T];
        return;
      }
      const value = params.get(String(key));
      if (value === null) {
        return;
      }
      const base = initial[key];
      if (Array.isArray(base)) {
        out[key] = (value ? value.split(',') : []) as T[keyof T];
      } else {
        out[key] = value as T[keyof T];
      }
    });
    return out;
  }, [location.search, initial]);

  const setState = (next: Partial<T>) => {
    const nextParams = new URLSearchParams(location.search);
    (Object.entries(next) as Array<[keyof T, T[keyof T]]>).forEach(([key, value]) => {
      if (!value) {
        nextParams.delete(String(key));
      } else if (Array.isArray(value)) {
        const normalized = value.filter((entry) => entry.length > 0);
        if (normalized.length) {
          nextParams.set(String(key), normalized.join(','));
        } else {
          nextParams.delete(String(key));
        }
      } else {
        nextParams.set(String(key), String(value));
      }
    });
    navigate({ search: nextParams.toString() }, { replace: true });
  };

  return { state, setState };
}

export function parseCommaList(raw: string | null): string[] {
  if (!raw) {
    return [];
  }
  return raw
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}
