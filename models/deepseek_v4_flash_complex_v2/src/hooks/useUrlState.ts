/* file: src/hooks/useUrlState.ts */

import { useSearchParams } from 'react-router-dom';
import { useCallback, useMemo } from 'react';

export function useUrlState(key: string, defaultValue = '') {
  const [searchParams, setSearchParams] = useSearchParams();

  const value = useMemo(() => searchParams.get(key) ?? defaultValue, [searchParams, key, defaultValue]);

  const setValue = useCallback(
    (newValue: string) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        if (newValue === '' || newValue === defaultValue) {
          next.delete(key);
        } else {
          next.set(key, newValue);
        }
        return next;
      }, { replace: true });
    },
    [setSearchParams, key, defaultValue],
  );

  return [value, setValue] as const;
}

export function useUrlArrayState(key: string) {
  const [searchParams, setSearchParams] = useSearchParams();

  const values = useMemo(() => {
    const raw = searchParams.get(key);
    return raw ? raw.split(',').filter(Boolean) : [];
  }, [searchParams, key]);

  const setValues = useCallback(
    (newValues: string[]) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        if (newValues.length === 0) {
          next.delete(key);
        } else {
          next.set(key, newValues.join(','));
        }
        return next;
      }, { replace: true });
    },
    [setSearchParams, key],
  );

  return [values, setValues] as const;
}