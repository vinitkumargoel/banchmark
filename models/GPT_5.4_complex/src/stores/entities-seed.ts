import { buildSeedData } from "@/data";
import { toRecord } from "@/lib/collections";

const seed = buildSeedData();

export const seedCollections = {
  controls: toRecord(seed.controls),
  evidence: toRecord(seed.evidence),
  risks: toRecord(seed.risks),
  vendors: toRecord(seed.vendors),
  audits: toRecord(seed.audits),
  incidents: toRecord(seed.incidents),
  policies: toRecord(seed.policies),
  trainings: toRecord(seed.trainings),
  tasks: toRecord(seed.tasks),
  people: toRecord(seed.people),
  frameworks: toRecord(seed.frameworks),
};

export const seedActivity = seed.activity;
export const seedNotifications = seed.notifications;
export const seedSavedViews = seed.savedViews;
