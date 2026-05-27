import type { ActivityEvent, Audit, Control, Evidence, Framework, Incident, Person, Policy, Risk, Task, Training, Vendor } from "../types/domain";
import { attachEntityActivity, makeActivity } from "./activity";
import { makeAudits } from "./audits";
import { controlsSeed } from "./controls";
import { attachEvidenceIds, makeEvidence } from "./evidence";
import { frameworksData } from "./frameworks";
import { incidentsData } from "./incidents";
import { peopleData } from "./people";
import { policiesData } from "./policies";
import { makeRisks } from "./risks";
import { makeTasks } from "./tasks";
import { makeTrainings } from "./trainings";
import { vendorsData } from "./vendors";

export type SeedData = {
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
  activity: ActivityEvent[];
};

export function buildSeedData(): SeedData {
  const initialEvidence = makeEvidence(controlsSeed);
  const controls = attachEvidenceIds(controlsSeed, initialEvidence);
  const risks = makeRisks(controls);
  const audits = makeAudits(controls, initialEvidence);
  const tasks = makeTasks(controls, risks, vendorsData, audits, initialEvidence);
  const trainings = makeTrainings(peopleData);
  const events = makeActivity(controls, risks, vendorsData);
  return {
    people: attachEntityActivity(peopleData, events),
    frameworks: attachEntityActivity(frameworksData, events),
    controls: attachEntityActivity(controls, events),
    evidence: attachEntityActivity(initialEvidence, events),
    risks: attachEntityActivity(risks, events),
    vendors: attachEntityActivity(vendorsData, events),
    audits: attachEntityActivity(audits, events),
    incidents: attachEntityActivity(incidentsData, events),
    policies: attachEntityActivity(policiesData, events),
    trainings: attachEntityActivity(trainings, events),
    tasks: attachEntityActivity(tasks, events),
    activity: events,
  };
}
