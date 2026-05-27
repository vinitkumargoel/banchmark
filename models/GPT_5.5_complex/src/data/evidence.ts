import type { Control, Evidence, EvidenceStatus, ID } from "../types/domain";
import { baseEntity, id, iso, pick, sources } from "./helpers";

const types = ["screenshot", "configuration export", "policy doc", "log sample", "attestation", "report", "ticket"] as const;
const statuses: EvidenceStatus[] = [
  ...Array<EvidenceStatus>(135).fill("current"),
  ...Array<EvidenceStatus>(28).fill("expiring_soon"),
  ...Array<EvidenceStatus>(36).fill("expired"),
  ...Array<EvidenceStatus>(26).fill("missing"),
];

export function makeEvidence(controls: Control[]): Evidence[] {
  return Array.from({ length: 225 }, (_, index) => {
    const linked = linkedControls(controls, index);
    const status = index < 25 ? "expiring_soon" : pick(statuses, index);
    return {
      ...baseEntity(id("EVD", 1000 + index, 5), pick(linked, 0).ownerId, -120 + (index % 70)),
      entityType: "evidence",
      status,
      name: `${pick(types, index)} for ${pick(linked, 0).name}`,
      type: pick(types, index),
      controlIds: linked.map((control) => control.id),
      ownerId: pick(linked, 0).ownerId,
      source: pick(sources, index),
      lastCollected: iso(-20 + (index % 50)),
      nextDue: status === "expired" ? iso(-1 - (index % 20)) : iso(3 + (index % 90)),
    };
  });
}

export function attachEvidenceIds(controls: Control[], evidence: Evidence[]): Control[] {
  const byControl = new Map<ID, ID[]>();
  evidence.forEach((item) => item.controlIds.forEach((controlId) => {
    byControl.set(controlId, [...(byControl.get(controlId) ?? []), item.id]);
  }));
  return controls.map((control) => ({ ...control, evidenceIds: byControl.get(control.id) ?? [] }));
}

function linkedControls(controls: Control[], index: number): Control[] {
  const count = 1 + (index % 4);
  return Array.from({ length: count }, (_, offset) => pick(controls, index * 7 + offset * 11));
}
