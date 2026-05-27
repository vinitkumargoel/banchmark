import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

export type ListUrlState = {
  q: string;
  view: string;
  sort: string;
  filters: Record<string, string>;
};

export function useUrlState(defaultView = "table"): [ListUrlState, (patch: Partial<ListUrlState>) => void] {
  const [params, setParams] = useSearchParams();
  const state = useMemo<ListUrlState>(() => {
    const filters: Record<string, string> = {};
    params.forEach((value, key) => {
      if (!["q", "view", "sort", "drawer"].includes(key)) filters[key] = value;
    });
    return {
      q: params.get("q") ?? "",
      view: params.get("view") ?? defaultView,
      sort: params.get("sort") ?? "",
      filters,
    };
  }, [defaultView, params]);

  const update = (patch: Partial<ListUrlState>) => {
    const next = new URLSearchParams(params);
    if (patch.q !== undefined) setOrDelete(next, "q", patch.q);
    if (patch.view !== undefined) setOrDelete(next, "view", patch.view);
    if (patch.sort !== undefined) setOrDelete(next, "sort", patch.sort);
    if (patch.filters) {
      Object.entries(patch.filters).forEach(([key, value]) => setOrDelete(next, key, value));
    }
    setParams(next, { replace: true });
  };
  return [state, update];
}

function setOrDelete(params: URLSearchParams, key: string, value: string): void {
  if (value) params.set(key, value);
  else params.delete(key);
}
