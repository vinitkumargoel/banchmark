import type { FrameworkKey } from "../types";
import { useEntitiesStore } from "./useEntitiesStore";

const memoCache = new Map<string, unknown>();

function withMemo<T>(key: string, fn: () => T): T {
  const next = fn();
  const serialized = JSON.stringify(next);
  const cacheKey = `${key}:${serialized.length}`;
  if (memoCache.has(cacheKey)) {
    return memoCache.get(cacheKey) as T;
  }
  memoCache.set(cacheKey, next);
  return next;
}

export function selectFailingControls() {
  return withMemo("failing-controls", () =>
    Object.values(useEntitiesStore.getState().controls).filter((item) => item.status === "failing")
  );
}

export function selectMyTasks(personId: string) {
  return withMemo(`my-tasks:${personId}`, () =>
    Object.values(useEntitiesStore.getState().tasks).filter((task) => task.assigneeId === personId)
  );
}

export function selectControlsByFramework(framework: FrameworkKey) {
  return withMemo(`framework:${framework}`, () =>
    Object.values(useEntitiesStore.getState().controls).filter((control) =>
      control.frameworkRequirements.some((mapping) => mapping.framework === framework)
    )
  );
}
