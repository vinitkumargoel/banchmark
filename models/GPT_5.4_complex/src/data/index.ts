import { subDays } from "date-fns";
import { buildAudits } from "@/data/audits";
import { buildControls } from "@/data/controls";
import { buildEvidence } from "@/data/evidence";
import { buildFrameworks } from "@/data/frameworks";
import { buildIncidents } from "@/data/incidents";
import { buildNotifications } from "@/data/notifications";
import { buildPeople } from "@/data/people";
import { buildPolicies } from "@/data/policies";
import { buildRisks } from "@/data/risks";
import { buildSavedViews } from "@/data/seed-views";
import { buildTasks } from "@/data/tasks";
import { buildTrainings } from "@/data/trainings";
import { buildVendors } from "@/data/vendors";
import type {
  ActivityEvent,
  Control,
  NotificationItem,
  SavedView,
} from "@/types/domain";

function attachEvidenceIds(controls: Control[], evidenceControlIds: Map<string, string[]>) {
  return controls.map((control) => ({
    ...control,
    evidenceIds: evidenceControlIds.get(control.id) ?? [],
  }));
}

function buildBackgroundActivity(): ActivityEvent[] {
  return Array.from({ length: 45 }, (_, index) => ({
    id: `bg-${index + 1}`,
    entityId: `misc-${index + 1}`,
    entityKind: "control",
    actorId: "per-0001",
    action: index % 2 === 0 ? "Background compliance event recorded" : "Evidence reminder sent",
    createdAt: subDays(new Date("2026-05-26T09:00:00Z"), index * 2).toISOString(),
  }));
}

export interface SeedData {
  controls: Control[];
  evidence: ReturnType<typeof buildEvidence>;
  risks: ReturnType<typeof buildRisks>;
  vendors: ReturnType<typeof buildVendors>;
  audits: ReturnType<typeof buildAudits>;
  incidents: ReturnType<typeof buildIncidents>;
  policies: ReturnType<typeof buildPolicies>;
  trainings: ReturnType<typeof buildTrainings>;
  tasks: ReturnType<typeof buildTasks>;
  people: ReturnType<typeof buildPeople>;
  frameworks: ReturnType<typeof buildFrameworks>;
  activity: ActivityEvent[];
  notifications: NotificationItem[];
  savedViews: SavedView[];
}

export function buildSeedData(): SeedData {
  const people = buildPeople();
  const frameworks = buildFrameworks(people);
  const rawControls = buildControls(frameworks, people);
  const evidence = buildEvidence(rawControls, people);
  const evidenceMap = evidence.reduce<Map<string, string[]>>((accumulator, item) => {
    for (const controlId of item.controlIds) {
      const existing = accumulator.get(controlId) ?? [];
      existing.push(item.id);
      accumulator.set(controlId, existing);
    }
    return accumulator;
  }, new Map());
  const controls = attachEvidenceIds(rawControls, evidenceMap);
  const risks = buildRisks(controls, people);
  const vendors = buildVendors(people, risks);
  const audits = buildAudits(controls, people);
  const incidents = buildIncidents(people);
  const policies = buildPolicies(people);
  const trainings = buildTrainings(people);
  const tasks = buildTasks(controls, evidence, risks, vendors, audits, trainings, people);
  const activity = [
    ...controls.flatMap((item) => item.activity),
    ...evidence.flatMap((item) => item.activity),
    ...risks.flatMap((item) => item.activity),
    ...vendors.flatMap((item) => item.activity),
    ...audits.flatMap((item) => [...item.activity, ...item.timeline]),
    ...incidents.flatMap((item) => item.activity),
    ...policies.flatMap((item) => item.activity),
    ...trainings.flatMap((item) => item.activity),
    ...tasks.flatMap((item) => item.activity),
    ...buildBackgroundActivity(),
  ].sort((left, right) => right.createdAt.localeCompare(left.createdAt));

  return {
    controls,
    evidence,
    risks,
    vendors,
    audits,
    incidents,
    policies,
    trainings,
    tasks,
    people,
    frameworks,
    activity,
    notifications: buildNotifications(),
    savedViews: buildSavedViews(),
  };
}
