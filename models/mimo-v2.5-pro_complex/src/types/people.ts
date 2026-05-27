import type { ID, ISO } from "./enums";

export interface Person {
  id: ID;
  name: string;
  email: string;
  role: string;
  department: string;
  isCurrentUser: boolean;
  createdAt: ISO;
  updatedAt: ISO;
}
