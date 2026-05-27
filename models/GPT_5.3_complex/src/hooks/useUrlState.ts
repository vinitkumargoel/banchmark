import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";

export type UrlValue = string | string[] | number | boolean | undefined;

function parseValue(raw: string | null): UrlValue {
  if (raw == null || raw === "") {
    return undefined;
  }
  if (raw.includes(",")) {
    return raw.split(",").filter(Boolean);
  }
  if (raw === "true" || raw === "false") {
    return raw === "true";
  }
  const num = Number(raw);
  if (!Number.isNaN(num) && raw.trim() !== "") {
    return num;
  }
  return raw;
}

function stringifyValue(value: UrlValue): string | null {
  if (value == null) return null;
  if (Array.isArray(value)) return value.join(",");
  return String(value);
}

export function useUrlState<T extends Record<string, UrlValue>>(defaults: T) {
  const [params, setParams] = useSearchParams();
  const state = useMemo(() => {
    return Object.entries(defaults).reduce<Record<string, UrlValue>>((acc, [key, fallback]) => {
      const parsed = parseValue(params.get(key));
      acc[key] = parsed ?? fallback;
      return acc;
    }, {}) as T;
  }, [defaults, params]);

  const setState = useCallback(
    (patch: Partial<T>) => {
      setParams((prev) => {
        const next = new URLSearchParams(prev);
        Object.entries(patch).forEach(([key, value]) => {
          const serial = stringifyValue(value);
          if (serial == null) {
            next.delete(key);
          } else {
            next.set(key, serial);
          }
        });
        return next;
      });
    },
    [setParams]
  );

  return [state, setState] as const;
}
