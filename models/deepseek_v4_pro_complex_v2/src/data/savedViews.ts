// file: src/data/savedViews.ts
import type { SavedView } from "../types";

export const seedSavedViews: SavedView[] = [
  {
    id: "SV-0001",
    name: "My controls",
    page: "controls",
    filters: { owner: "P-00001" },
    sort: { field: "status", direction: "asc" },
  },
  {
    id: "SV-0002",
    name: "Failing controls",
    page: "controls",
    filters: { status: "failing" },
    sort: { field: "nextReview", direction: "asc" },
  },
  {
    id: "SV-0003",
    name: "Critical risks",
    page: "risks",
    filters: { severity: "4,5" },
    sort: { field: "residualScore", direction: "desc" },
  },
  {
    id: "SV-0004",
    name: "My open tasks",
    page: "tasks",
    filters: { assignee: "P-00001", status: "todo,in_progress" },
  },
  {
    id: "SV-0005",
    name: "Expiring evidence",
    page: "evidence",
    filters: { status: "expiring_soon" },
    sort: { field: "nextDue", direction: "asc" },
  },
  {
    id: "SV-0006",
    name: "High tier vendors",
    page: "vendors",
    filters: { tier: "critical,high" },
  },
  {
    id: "SV-0007",
    name: "Open incidents",
    page: "incidents",
    filters: { state: "open,investigating" },
    sort: { field: "detectedAt", direction: "desc" },
  },
  {
    id: "SV-0008",
    name: "In review policies",
    page: "policies",
    filters: { status: "in_review" },
  },
];