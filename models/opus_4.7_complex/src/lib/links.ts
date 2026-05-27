// file: src/lib/links.ts
import type { EntityType, ID } from "@/types/core";

/** Canonical route (and drawer query) for an entity. */
export function entityHref(type: EntityType, id: ID): string {
  switch (type) {
    case "control": return `/app/controls?drawer=control:${id}`;
    case "risk": return `/app/risks?drawer=risk:${id}`;
    case "vendor": return `/app/vendors/${id}`;
    case "audit": return `/app/audits/${id}`;
    case "incident": return `/app/incidents/${id}`;
    case "policy": return `/app/policies?policy=${id}`;
    case "evidence": return `/app/evidence?drawer=evidence:${id}`;
    case "training": return `/app/trainings?drawer=training:${id}`;
    case "person": return `/app/people?drawer=person:${id}`;
    case "framework": return `/app/frameworks/${id}`;
    case "task": return `/app/tasks`;
  }
}

export function entityListHref(type: EntityType): string {
  const map: Record<EntityType, string> = {
    control: "/app/controls",
    risk: "/app/risks",
    vendor: "/app/vendors",
    audit: "/app/audits",
    incident: "/app/incidents",
    policy: "/app/policies",
    evidence: "/app/evidence",
    training: "/app/trainings",
    person: "/app/people",
    framework: "/app/frameworks",
    task: "/app/tasks",
  };
  return map[type];
}
