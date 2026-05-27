// file: src/data/generators/views.ts
import type { SavedView } from "@/types/views";

/** Two seed saved views per list page. `query` keys match the page useUrlState. */
export function genSavedViews(): SavedView[] {
  const v = (id: string, name: string, page: string, query: Record<string, string>): SavedView => ({
    id,
    name,
    page,
    query,
    seeded: true,
  });
  return [
    v("sv-ctl-1", "Owned by me", "controls", { owner: "p-01" }),
    v("sv-ctl-2", "Due this month", "controls", { sort: "nextReview:asc" }),
    v("sv-risk-1", "High residual", "risks", { sort: "residualScore:desc" }),
    v("sv-risk-2", "My risks", "risks", { owner: "p-01" }),
    v("sv-evd-1", "Expiring SOC 2", "evidence", { status: "expiring_soon", framework: "soc2" }),
    v("sv-evd-2", "Missing evidence", "evidence", { status: "missing" }),
    v("sv-vnd-1", "Critical vendors", "vendors", { tier: "critical" }),
    v("sv-vnd-2", "Renewing soon", "vendors", { sort: "contractEnd:asc" }),
    v("sv-inc-1", "Active SEV1/2", "incidents", { severity: "sev1", state: "open" }),
    v("sv-inc-2", "My incidents", "incidents", { owner: "p-01" }),
    v("sv-task-1", "My open tasks", "tasks", { assignee: "p-01" }),
    v("sv-task-2", "Urgent & high", "tasks", { priority: "urgent" }),
  ];
}
