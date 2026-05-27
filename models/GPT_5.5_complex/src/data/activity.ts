import type { ActivityEvent, Control, Risk, Vendor } from "../types/domain";
import { activity, pick } from "./helpers";

export function makeActivity(controls: Control[], risks: Risk[], vendors: Vendor[]): ActivityEvent[] {
  const base = Array.from({ length: 90 }, (_, index) => {
    if (index % 3 === 0) {
      const control = pick(controls, index);
      return activity(index + 1, control.id, "control", "Control updated", `${control.id} moved through review.`);
    }
    if (index % 3 === 1) {
      const risk = pick(risks, index);
      return activity(index + 1, risk.id, "risk", "Risk reviewed", `${risk.id} residual score was reviewed.`);
    }
    const vendor = pick(vendors, index);
    return activity(index + 1, vendor.id, "vendor", "Vendor reviewed", `${vendor.name} questionnaire was refreshed.`);
  });
  return base.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function attachEntityActivity<T extends { id: string; activity: ActivityEvent[] }>(items: T[], events: ActivityEvent[]): T[] {
  return items.map((item) => ({ ...item, activity: events.filter((event) => event.entityId === item.id).slice(0, 5) }));
}
