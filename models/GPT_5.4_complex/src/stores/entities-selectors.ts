import type { ID } from "@/types/domain";
import type { EntitiesState } from "@/stores/entities-store";

export const selectFailingControls = (state: EntitiesState) =>
  Object.values(state.controls).filter((control) => control.status === "failing");

export const selectMyTasks = (personId: ID) => (state: EntitiesState) =>
  Object.values(state.tasks).filter((task) => task.assigneeId === personId);

export const selectControlsByFramework = (frameworkKey: string) => (state: EntitiesState) =>
  Object.values(state.controls).filter((control) =>
    control.frameworkRequirements.some((requirement) => requirement.framework === frameworkKey),
  );

export const selectCurrentUser = (state: EntitiesState) =>
  Object.values(state.people).find((person) => person.isCurrentUser) ?? Object.values(state.people)[0];
