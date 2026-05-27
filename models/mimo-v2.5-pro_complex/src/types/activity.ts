import type { ID, ISO } from "./enums";

export interface ActivityEvent {
  id: ID;
  actorId: ID;
  action: string;
  entityId: ID;
  entityType: string;
  entityName: string;
  timestamp: ISO;
  details?: string;
}
