import { people } from "./people";
import { frameworks } from "./frameworks";
import { controls as rawControls, linkEvidenceToControls, linkControlsToFrameworks } from "./controls";
import { createEvidence } from "./evidence";
import { createRisks } from "./risks";
import { createVendors } from "./vendors";
import { createAudits } from "./audits";
import { createIncidents } from "./incidents";
import { createPolicies } from "./policies";
import { createTrainings } from "./trainings";
import { createTasks } from "./tasks";

// Generate controls first
const controlIds = rawControls.map((c) => c.id);

// Generate evidence and link to controls
const evidence = createEvidence(controlIds);
const controls = linkEvidenceToControls(rawControls, evidence);

// Link controls to frameworks
const linkedFrameworks = linkControlsToFrameworks(frameworks, controls);

// Generate other entities
const risks = createRisks(controlIds);
const vendors = createVendors();
const audits = createAudits();
const incidents = createIncidents();
const policies = createPolicies();
const trainings = createTrainings();
const tasks = createTasks(controlIds);

// Generate activity from entities
const activity = generateActivityFeed();

function generateActivityFeed() {
  const events: Array<{
    id: string;
    actorId: string;
    action: string;
    entityId: string;
    entityType: string;
    entityName: string;
    timestamp: string;
    details?: string;
  }> = [];

  // Generate 90 days of background activity
  for (let day = 0; day < 90; day++) {
    const eventsPerDay = (day * 3 + 7) % 5;
    for (let e = 0; e < eventsPerDay; e++) {
      const seed = day * 5 + e;
      const actorIdx = seed % people.length;
      const ctrlIdx = seed % controls.length;
      const actions = ["updated", "reviewed", "commented on", "approved", "requested evidence for"];
      const action = actions[seed % actions.length]!;
      const ctrl = controls[ctrlIdx]!;

      events.push({
        id: `act-${day}-${e}`,
        actorId: people[actorIdx]!.id,
        action,
        entityId: ctrl.id,
        entityType: "control",
        entityName: ctrl.name,
        timestamp: new Date(Date.now() - day * 86400000 - e * 3600000).toISOString(),
        details: `${action} ${ctrl.name}`,
      });
    }
  }

  return events.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

export const mockData = {
  people,
  frameworks: linkedFrameworks,
  controls,
  evidence,
  risks,
  vendors,
  audits,
  incidents,
  policies,
  trainings,
  tasks,
  activity,
};
