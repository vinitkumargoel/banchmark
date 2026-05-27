// file: src/components/grc/controlColumns.tsx
import type { Column } from "@/components/ui";
import type { Control } from "@/types/controls";
import type { Person } from "@/types/people";
import { controlStatusMeta } from "@/lib/status";
import { formatDate } from "@/lib/format";
import { StatusBadge } from "./StatusBadge";
import { FrameworkChips } from "./FrameworkChips";
import { PersonInline } from "./PersonInline";

export function controlColumns(peopleMap: Map<string, Person>): Column<Control>[] {
  return [
    { key: "code", header: "ID", sortable: true, width: "120px", cell: (c) => <span className="font-mono text-[12px] text-secondary">{c.code}</span> },
    { key: "name", header: "Name", sortable: true, cell: (c) => <span className="text-[13px] font-medium text-primary">{c.name}</span> },
    { key: "frameworks", header: "Frameworks", hideable: true, cell: (c) => <FrameworkChips frameworks={c.frameworkRequirements.map((r) => r.framework)} /> },
    { key: "status", header: "Status", sortable: true, cell: (c) => <StatusBadge meta={controlStatusMeta(c.status)} /> },
    { key: "owner", header: "Owner", sortable: true, hideable: true, cell: (c) => <PersonInline person={peopleMap.get(c.ownerId)} /> },
    { key: "evidence", header: "Evidence", sortable: true, align: "right", hideable: true, cell: (c) => <span className="tnum">{c.evidenceIds.length}</span> },
    { key: "lastReviewed", header: "Last reviewed", sortable: true, hideable: true, cell: (c) => <span className="tnum whitespace-nowrap text-[13px]">{formatDate(c.lastReviewed)}</span> },
    { key: "nextReview", header: "Next review", sortable: true, hideable: true, cell: (c) => <span className="tnum whitespace-nowrap text-[13px]">{formatDate(c.nextReview)}</span> },
  ];
}

/** Comparable sort value for a control by column key. */
export function controlSortValue(c: Control, key: string, peopleMap: Map<string, Person>): string | number {
  switch (key) {
    case "name": return c.name.toLowerCase();
    case "status": return c.status;
    case "owner": return peopleMap.get(c.ownerId)?.name.toLowerCase() ?? "";
    case "evidence": return c.evidenceIds.length;
    case "lastReviewed": return c.lastReviewed ? new Date(c.lastReviewed).getTime() : 0;
    case "nextReview": return c.nextReview ? new Date(c.nextReview).getTime() : Number.MAX_SAFE_INTEGER;
    default: return c.code;
  }
}
