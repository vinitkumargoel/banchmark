import type { SavedView } from "@/types";

function view(id: string, label: string, page: string, query: Record<string, string>): SavedView {
  return { id, label, page, query };
}

export function createSeedSavedViews(): Record<string, SavedView[]> {
  return {
    controls: [
      view("controls-all", "All", "controls", {}),
      view("controls-failing", "Failing", "controls", { status: "failing" }),
    ],
    evidence: [
      view("evidence-all", "All", "evidence", {}),
      view("evidence-expiring", "Expiring soon", "evidence", { status: "expiring_soon" }),
    ],
    risks: [
      view("risks-all", "All", "risks", {}),
      view("risks-high", "High severity", "risks", { severity: "4-5" }),
    ],
    vendors: [
      view("vendors-all", "All", "vendors", {}),
      view("vendors-review", "Due for review", "vendors", { status: "review" }),
    ],
    tasks: [
      view("tasks-all", "All", "tasks", {}),
      view("tasks-mine", "My tasks", "tasks", { assignee: "me" }),
    ],
    people: [
      view("people-all", "All", "people", {}),
      view("people-security", "Security", "people", { department: "Security" }),
    ],
    audits: [
      view("audits-all", "All", "audits", {}),
      view("audits-active", "Active", "audits", { state: "fieldwork" }),
    ],
    incidents: [
      view("incidents-all", "All", "incidents", {}),
      view("incidents-open", "Open", "incidents", { state: "open" }),
    ],
    policies: [
      view("policies-all", "All", "policies", {}),
      view("policies-security", "Security", "policies", { category: "Security" }),
    ],
    trainings: [
      view("trainings-all", "All", "trainings", {}),
      view("trainings-incomplete", "Incomplete", "trainings", { completion: "lt50" }),
    ],
  };
}
