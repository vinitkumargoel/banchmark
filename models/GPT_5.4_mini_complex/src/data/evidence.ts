import type { EvidenceItem, EvidenceStatus } from "@/types";
import { dateForIndex, makeId, seedRng, repeatValue } from "./shared";
import { controlsBuild } from "./controls";
import { people } from "./people";

const types = ["screenshot", "configuration export", "policy doc", "log sample", "attestation", "report", "ticket"] as const;
const sources = ["AWS Config", "Datadog", "JumpCloud", "Okta", "GitHub", "Linear", "Confluence", "GDrive"] as const;
const statuses = [
  ...repeatValue("current", 145),
  ...repeatValue("expiring_soon", 25),
  ...repeatValue("expired", 30),
  ...repeatValue("missing", 25),
] as const satisfies readonly EvidenceStatus[];

export function buildEvidence(): Record<string, EvidenceItem> {
  const rng = seedRng("evidence");
  const controls = Object.values(controlsBuild.controls);
  const evidence: Record<string, EvidenceItem> = {};
  controls.forEach((control) => {
    control.evidence = [];
  });

  statuses.forEach((status, index) => {
    const id = makeId("EVD", index);
    const controlCount = 1 + Math.floor(rng() * 4);
    const linkedControls = Array.from({ length: controlCount }, (_, offset) => controls[(index * 3 + offset * 11) % controls.length]!.id);
    const createdAt = dateForIndex(index % 90);
    const item: EvidenceItem = {
      id,
      createdAt,
      updatedAt: createdAt,
      createdBy: makeId("PER", index % Object.keys(people).length),
      activity: [],
      name: `${types[index % types.length]!} ${String(index + 1).padStart(3, "0")}`,
      type: types[index % types.length]!,
      status,
      lastCollectedAt: dateForIndex(Math.max(0, index - 3)),
      nextDueAt: dateForIndex(index % 90),
      ownerId: makeId("PER", (index + 2) % Object.keys(people).length),
      source: sources[index % sources.length]!,
      controlIds: linkedControls,
    };
    evidence[id] = item;
    linkedControls.forEach((controlId) => {
      const control = controlsBuild.controls[controlId];
      if (!control) return;
      control.evidence.push({
        id: `${controlId}-${id}`,
        evidenceId: id,
        status,
        lastCollectedAt: item.lastCollectedAt,
        nextDueAt: item.nextDueAt,
      });
    });
  });
  return evidence;
}

export const evidence = buildEvidence();
