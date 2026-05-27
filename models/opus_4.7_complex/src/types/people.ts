// file: src/types/people.ts
import type { ID } from "./core";

export interface Person {
  id: ID;
  name: string;
  email: string;
  /** Job title, e.g. "Head of Security". */
  title: string;
  /** Coarse role bucket used for permissions copy. */
  role: "Admin" | "Editor" | "Auditor" | "Viewer";
  department: string;
  isCurrentUser?: boolean;
}
