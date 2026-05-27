// file: src/stores/selectors.ts
import type { Control } from "@/types/controls";
import type { Evidence } from "@/types/evidence";
import type { Risk } from "@/types/risks";
import type { Incident } from "@/types/incidents";
import type { Task } from "@/types/tasks";
import type { ControlStatus, FrameworkKey } from "@/types/enums";
import { daysUntil } from "@/lib/format";
import { riskScore } from "@/lib/risk";

/** Memoize a single-array selector by array reference identity. */
function memo1<T, R>(fn: (arr: T[]) => R): (arr: T[]) => R {
  let lastArr: T[] | undefined;
  let lastR: R;
  return (arr) => {
    if (arr !== lastArr) {
      lastArr = arr;
      lastR = fn(arr);
    }
    return lastR;
  };
}

/** Memoize an (array, param) selector; cache resets when the array ref changes. */
function memoKeyed<T, P, R>(fn: (arr: T[], p: P) => R): (arr: T[], p: P) => R {
  let lastArr: T[] | undefined;
  let cache = new Map<P, R>();
  return (arr, p) => {
    if (arr !== lastArr) {
      lastArr = arr;
      cache = new Map();
    }
    if (!cache.has(p)) cache.set(p, fn(arr, p));
    return cache.get(p)!;
  };
}

export const selectFailingControls = memo1((controls: Control[]) => controls.filter((c) => c.status === "failing"));

export const selectControlsByFramework = memoKeyed((controls: Control[], key: FrameworkKey) =>
  controls.filter((c) => c.frameworkRequirements.some((r) => r.framework === key)),
);

export const selectMyTasks = memoKeyed((tasks: Task[], personId: string) =>
  tasks.filter((t) => t.assigneeId === personId),
);

export const selectOpenMyTasks = memoKeyed((tasks: Task[], personId: string) =>
  tasks.filter((t) => t.assigneeId === personId && t.state !== "done"),
);

export const selectExpiringEvidence = memoKeyed((evidence: Evidence[], days: number) =>
  evidence.filter((e) => e.nextDue !== null && daysUntil(e.nextDue) >= 0 && daysUntil(e.nextDue) <= days),
);

export const selectOpenHighRisks = memo1((risks: Risk[]) =>
  risks.filter((r) => r.status !== "closed" && riskScore(r.likelihood, r.impact) >= 9),
);

export const selectActiveIncidents = memo1((incidents: Incident[]) =>
  incidents.filter((i) => i.state !== "resolved" && i.state !== "closed"),
);

/** Counts of controls by status (for stat strips + charts). */
export const selectControlStatusCounts = memo1((controls: Control[]) => {
  const counts: Record<ControlStatus, number> = {
    not_started: 0,
    in_progress: 0,
    implemented: 0,
    needs_review: 0,
    failing: 0,
  };
  for (const c of controls) counts[c.status]++;
  return counts;
});
