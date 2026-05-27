// file: src/stores/selectors.ts
import type { ID, Control, Task, FrameworkKey } from "../types";
import { useEntitiesStore } from "./useEntitiesStore";

export function selectFailingControls(): Control[] {
  return useEntitiesStore.getState().controls.filter((c) => c.status === "failing");
}

export function selectMyTasks(personId: ID): Task[] {
  return useEntitiesStore.getState().tasks.filter((t) => t.assigneeId === personId);
}

export function selectControlsByFramework(key: FrameworkKey): Control[] {
  return useEntitiesStore
    .getState()
    .controls.filter((c) => c.frameworkRequirements.some((fr) => fr.frameworkKey === key));
}

export function selectEvidenceByControl(controlId: ID) {
  return useEntitiesStore.getState().evidence.filter((e) => e.controlIds.includes(controlId));
}

export function selectRisksByControl(controlId: ID) {
  return useEntitiesStore.getState().risks.filter((r) => r.linkedControlIds.includes(controlId));
}
