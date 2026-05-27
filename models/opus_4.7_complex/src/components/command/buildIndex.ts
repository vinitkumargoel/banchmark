// file: src/components/command/buildIndex.ts
import type { EntityType } from "@/types/core";
import { entityHref } from "@/lib/links";
import { ALL_NAV } from "@/lib/nav";
import type { useEntitiesStore } from "@/stores/entitiesStore";

export type CommandKind = "entity" | "nav" | "action";

export interface CommandItem {
  id: string;
  kind: CommandKind;
  label: string;
  sublabel?: string;
  group: string;
  keywords: string;
  href?: string;
  entity?: { type: EntityType; id: string; label: string; title: string };
  onRun?: () => void;
}

type Store = ReturnType<typeof useEntitiesStore.getState>;

const ref = (type: EntityType, id: string, label: string, title: string, group: string): CommandItem => ({
  id: `${type}:${id}`,
  kind: "entity",
  label,
  sublabel: title,
  group,
  keywords: `${label} ${title}`,
  href: entityHref(type, id),
  entity: { type, id, label, title },
});

/** Entities + navigation routes as searchable command items. */
export function buildEntityIndex(s: Store): CommandItem[] {
  return [
    ...s.controls.map((c) => ref("control", c.id, c.code, c.name, "Controls")),
    ...s.risks.map((r) => ref("risk", r.id, r.code, r.title, "Risks")),
    ...s.vendors.map((v) => ref("vendor", v.id, v.code, v.name, "Vendors")),
    ...s.audits.map((a) => ref("audit", a.id, a.code, a.name, "Audits")),
    ...s.incidents.map((i) => ref("incident", i.id, i.code, i.title, "Incidents")),
    ...s.policies.map((p) => ref("policy", p.id, p.code, p.name, "Policies")),
    ...s.evidence.map((e) => ref("evidence", e.id, e.code, e.name, "Evidence")),
    ...s.people.map((p) => ref("person", p.id, p.name, p.title, "People")),
    ...ALL_NAV.map((n): CommandItem => ({ id: `nav:${n.key}`, kind: "nav", label: n.label, group: "Navigation", keywords: `${n.label} go to`, href: n.to })),
  ];
}
