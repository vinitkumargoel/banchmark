import {
  activity,
  audits,
  controls,
  evidence,
  frameworks,
  incidents,
  people,
  policies,
  risks,
  tasks,
  trainings,
  vendors
} from "../data";
import type { BaseEntity } from "../types";

export function toRecord<T extends BaseEntity>(items: T[]): Record<string, T> {
  return items.reduce<Record<string, T>>((acc, item) => {
    acc[item.id] = item;
    return acc;
  }, {});
}

export const initialEntities = {
  controls: toRecord(controls),
  evidence: toRecord(evidence),
  risks: toRecord(risks),
  vendors: toRecord(vendors),
  audits: toRecord(audits),
  incidents: toRecord(incidents),
  policies: toRecord(policies),
  trainings: toRecord(trainings),
  tasks: toRecord(tasks),
  people: toRecord(people),
  frameworks: toRecord(frameworks),
  activity
};
