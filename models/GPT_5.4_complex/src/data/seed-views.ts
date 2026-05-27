import { makeId } from "@/data/shared";
import type { SavedView } from "@/types/domain";

export function buildSavedViews() {
  const pages = ["controls", "risks", "evidence", "vendors", "tasks", "incidents"];
  return pages.flatMap<SavedView>((page, index) => [
    {
      id: makeId("svw", index * 2 + 1),
      page,
      label: "Needs attention",
      query: { search: "", state: "attention" },
    },
    {
      id: makeId("svw", index * 2 + 2),
      page,
      label: "My queue",
      query: { owner: "me" },
    },
  ]);
}
