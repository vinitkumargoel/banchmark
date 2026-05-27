import filesJson from "./data/files.json";
import agentsJson from "./data/agents.json";
import type { Agent, FilesMap } from "./types";

export const FILES: FilesMap = filesJson as FilesMap;
export const AGENTS: Agent[] = agentsJson as Agent[];
export const FILE_ORDER: string[] = Object.keys(FILES);
export const PROV_ORDER: string[] = [
  "Anthropic",
  "OpenAI",
  "Google",
  "DeepSeek",
  "Alibaba",
  "MiniMax",
  "Xiaomi",
  "Unknown",
];
