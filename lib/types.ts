export type AgentStatus = "complete" | "partial" | "empty";

export interface Agent {
  id: string;
  folder: string;
  name: string;
  provider: string;
  variant: string;
  output: string;
  files: number;
  status: AgentStatus;
}

export type FilesMap = Record<string, string>;

export type View = "source" | "preview";
export type Theme = "light" | "dark";
