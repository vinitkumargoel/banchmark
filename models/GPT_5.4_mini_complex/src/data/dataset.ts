import type { EntityCollections } from "@/types";
import { buildFrameworks } from "./frameworks";
import { people } from "./people";
import { controlsBuild } from "./controls";
import { evidence } from "./evidence";
import { risks } from "./risks";
import { vendors } from "./vendors";
import { audits } from "./audits";
import { incidents } from "./incidents";
import { policies } from "./policies";
import { trainings } from "./trainings";
import { tasks } from "./tasks";
import { buildActivityFeed } from "./activity";

export function createDataset(): EntityCollections {
  const collections: EntityCollections = {
    controls: controlsBuild.controls,
    evidence,
    risks,
    vendors,
    audits,
    incidents,
    policies,
    trainings,
    tasks,
    people,
    frameworks: buildFrameworks(controlsBuild.sectionControlIds),
    activity: [],
  };
  collections.activity = buildActivityFeed(collections);
  return collections;
}

export const dataset = createDataset();
