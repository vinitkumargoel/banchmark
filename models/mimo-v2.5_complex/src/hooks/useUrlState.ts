import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

interface UrlStateOptions<T extends string> {
  param: string;
  defaultValue: T;
  parse?: (value: string) => T;
}

export function useUrlState<T extends string>({
  param,
  defaultValue,
  parse,
}: UrlStateOptions<T>): [T, (value: T) => void] {
  const [searchParams, setSearchParams] = useSearchParams();

  const value = useMemo(() => {
    const raw = searchParams.get(param);
    if (!raw) return defaultValue;
    return parse ? parse(raw) : (raw as T);
  }, [searchParams, param, defaultValue, parse]);

  const setValue = useCallback(
    (newValue: T) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        if (newValue === defaultValue) {
          next.delete(param);
        } else {
          next.set(param, newValue);
        }
        return next;
      });
    },
    [setSearchParams, param, defaultValue],
  );

  return [value, setValue];
}
