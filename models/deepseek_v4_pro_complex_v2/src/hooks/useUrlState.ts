// file: src/hooks/useUrlState.ts
import { useSearchParams } from "react-router-dom";
import { useCallback, useMemo, useRef } from "react";

interface UrlStateOptions {
  defaults?: Record<string, string>;
}

export function useUrlState(options: UrlStateOptions = {}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const defaultsRef = useRef(options.defaults ?? {});
  defaultsRef.current = options.defaults ?? {};

  const params = useMemo(() => {
    const merged: Record<string, string> = { ...defaultsRef.current };
    searchParams.forEach((value, key) => {
      merged[key] = value;
    });
    return merged;
  }, [searchParams]);

  const getParam = useCallback(
    (key: string) => params[key] ?? "",
    [params]
  );

  const setParam = useCallback(
    (key: string, value: string) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        const defVal = defaultsRef.current[key];
        if (value === "" || value === defVal) {
          next.delete(key);
        } else {
          next.set(key, value);
        }
        return next;
      }, { replace: true });
    },
    [setSearchParams]
  );

  const setParams = useCallback(
    (updates: Record<string, string>) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        for (const [key, value] of Object.entries(updates)) {
          const defVal = defaultsRef.current[key];
          if (value === "" || value === defVal) {
            next.delete(key);
          } else {
            next.set(key, value);
          }
        }
        return next;
      }, { replace: true });
    },
    [setSearchParams]
  );

  const getFilters = useCallback(
    (prefix = ""): Record<string, string[]> => {
      const result: Record<string, string[]> = {};
      searchParams.forEach((value, key) => {
        if (key.startsWith(prefix)) {
          result[key] = value.split(",").filter(Boolean);
        }
      });
      return result;
    },
    [searchParams]
  );

  return { params, getParam, setParam, setParams, getFilters, searchParams };
}
