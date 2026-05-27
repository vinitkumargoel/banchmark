// file: src/data/dataset.ts
import type { EntityRef, ActivityEvent } from "@/types/core";
import type { Person } from "@/types/people";
import type { Framework } from "@/types/frameworks";
import type { Control } from "@/types/controls";
import type { Evidence } from "@/types/evidence";
import type { Risk } from "@/types/risks";
import type { Vendor } from "@/types/vendors";
import type { Audit } from "@/types/audits";
import type { Incident } from "@/types/incidents";
import type { Policy } from "@/types/policies";
import type { Training } from "@/types/trainings";
import type { Task } from "@/types/tasks";
import type { Notification } from "@/types/notifications";
import type { SavedView } from "@/types/views";
import { mulberry32 } from "./seed";
import { genPeople } from "./generators/people";
import { genFrameworks } from "./generators/frameworks";
import { genControls } from "./generators/controls";
import { genEvidence } from "./generators/evidence";
import { genVendors } from "./generators/vendors";
import { genRisks } from "./generators/risks";
import { genAudits } from "./generators/audits";
import { genIncidents } from "./generators/incidents";
import { genPolicies } from "./generators/policies";
import { genTrainings } from "./generators/trainings";
import { genTasks } from "./generators/tasks";
import { genBackgroundActivity } from "./generators/activity";
import { genNotifications } from "./generators/notifications";
import { genSavedViews } from "./generators/views";

export interface Dataset {
  people: Person[];
  frameworks: Framework[];
  controls: Control[];
  evidence: Evidence[];
  risks: Risk[];
  vendors: Vendor[];
  audits: Audit[];
  incidents: Incident[];
  policies: Policy[];
  trainings: Training[];
  tasks: Task[];
  notifications: Notification[];
  savedViews: SavedView[];
  activity: ActivityEvent[];
  currentUserId: string;
}

function build(): Dataset {
  const rng = mulberry32(0x48656c78); // "Helx"
  const people = genPeople();
  const currentUserId = people.find((p) => p.isCurrentUser)?.id ?? people[0]!.id;
  const frameworks = genFrameworks(rng);
  const controls = genControls(rng, people);
  const evidence = genEvidence(rng, controls, people);
  const vendors = genVendors(rng, people);
  const risks = genRisks(rng, controls, vendors, people);
  const audits = genAudits(rng, controls, people);
  const incidents = genIncidents(rng, controls, people);
  const policies = genPolicies(rng, people);
  const trainings = genTrainings(rng, people);

  // Referential integrity: control evidence counts mirror linked evidence.
  const evByControl = new Map<string, string[]>();
  for (const e of evidence) for (const cid of e.controlIds) (evByControl.get(cid) ?? evByControl.set(cid, []).get(cid)!).push(e.id);
  for (const c of controls) c.evidenceIds = evByControl.get(c.id) ?? [];

  // Map controls into framework sections via their requirement refs.
  const ctlBySection = new Map<string, string[]>();
  for (const c of controls)
    for (const r of c.frameworkRequirements) {
      const key = `${r.framework}::${r.sectionId}`;
      (ctlBySection.get(key) ?? ctlBySection.set(key, []).get(key)!).push(c.id);
    }
  for (const f of frameworks) for (const s of f.sections) s.controlIds = ctlBySection.get(`${f.key}::${s.id}`) ?? [];

  // Vendor ← risk links.
  for (const r of risks) if (r.linkedVendorId) vendors.find((v) => v.id === r.linkedVendorId)?.linkedRiskIds.push(r.id);

  // Cross-entity refs for tasks / activity / notifications.
  const toRef = (type: EntityRef["type"], id: string, label: string, title: string): EntityRef => ({ type, id, label, title });
  const taskRefs: EntityRef[] = [
    ...controls.map((c) => toRef("control", c.id, c.code, c.name)),
    ...risks.map((r) => toRef("risk", r.id, r.code, r.title)),
    ...vendors.map((v) => toRef("vendor", v.id, v.code, v.name)),
    ...audits.map((a) => toRef("audit", a.id, a.code, a.name)),
    ...evidence.map((e) => toRef("evidence", e.id, e.code, e.name)),
  ];
  const allRefs: EntityRef[] = [
    ...taskRefs,
    ...incidents.map((i) => toRef("incident", i.id, i.code, i.title)),
    ...policies.map((p) => toRef("policy", p.id, p.code, p.name)),
  ];

  const tasks = genTasks(rng, taskRefs, people, currentUserId);
  const notifications = genNotifications(rng, allRefs, people);
  const savedViews = genSavedViews();

  // Global activity feed: every entity's activity + 90-day background, newest first.
  const entityActivity: ActivityEvent[] = [
    ...controls, ...evidence, ...risks, ...vendors, ...audits, ...incidents, ...policies, ...trainings, ...tasks,
  ].flatMap((e) => e.activity);
  const activity = [...entityActivity, ...genBackgroundActivity(rng, allRefs, people)].sort(
    (a, b) => new Date(b.at).getTime() - new Date(a.at).getTime(),
  );

  return { people, frameworks, controls, evidence, risks, vendors, audits, incidents, policies, trainings, tasks, notifications, savedViews, activity, currentUserId };
}

/** Built once at module load; deterministic across reloads within a session. */
export const dataset: Dataset = build();
