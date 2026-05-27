import { promises as fs } from "fs";
import path from "path";
import { AGENTS } from "./benchmark-data";
import type { Agent } from "./types";

/**
 * In-repo location of synced agent outputs. Populated by scripts/sync-models.mjs.
 * Everything is flat: models/<agent.id>/ contains the agent's source + dist/.
 */
export const MODELS_BASE = path.join(process.cwd(), "models");

export const EXCLUDED_NAMES = new Set<string>([
  "node_modules",
  ".git",
  ".next",
  ".turbo",
  ".cache",
  ".vscode",
  ".idea",
  "dist",
  "build",
  "out",
  ".DS_Store",
  ".grill-me",
  "package-lock.json",
  "yarn.lock",
  "pnpm-lock.yaml",
]);

export function findAgent(id: string): Agent | null {
  return AGENTS.find((a) => a.id === id) ?? null;
}

export function resolveAgentRoot(agent: Agent): string {
  return path.join(MODELS_BASE, agent.id);
}

export function resolveOutputDir(agent: Agent): string | null {
  const out = agent.output.trim();
  if (!out || out === "—" || out === "-") return null;
  return resolveAgentRoot(agent);
}

export function safeJoin(root: string, rel: string): string | null {
  const normalized = path
    .normalize(rel)
    .replace(/^(\.\.[/\\])+/, "");
  const full = path.join(root, normalized);
  const r = path.resolve(root);
  const f = path.resolve(full);
  if (f !== r && !f.startsWith(r + path.sep)) return null;
  return f;
}

export interface TreeNode {
  name: string;
  path: string;
  type: "file" | "dir";
  size?: number;
  children?: TreeNode[];
}

export async function readTree(
  root: string,
  rel: string = "",
): Promise<TreeNode[]> {
  const abs = path.join(root, rel);
  let entries: import("fs").Dirent[];
  try {
    entries = await fs.readdir(abs, { withFileTypes: true });
  } catch {
    return [];
  }
  const out: TreeNode[] = [];
  for (const e of entries) {
    if (EXCLUDED_NAMES.has(e.name)) continue;
    if (e.name.startsWith(".") && e.name !== ".gitignore" && e.name !== ".env.example") continue;
    const childRel = rel ? `${rel}/${e.name}` : e.name;
    if (e.isDirectory()) {
      const children = await readTree(root, childRel);
      out.push({ name: e.name, path: childRel, type: "dir", children });
    } else if (e.isFile()) {
      let size = 0;
      try {
        const st = await fs.stat(path.join(abs, e.name));
        size = st.size;
      } catch {}
      out.push({ name: e.name, path: childRel, type: "file", size });
    }
  }
  out.sort((a, b) => {
    if (a.type !== b.type) return a.type === "dir" ? -1 : 1;
    return a.name.localeCompare(b.name);
  });
  return out;
}

const TEXT_EXT = new Set([
  ".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".json", ".md", ".mdx",
  ".css", ".scss", ".sass", ".less", ".html", ".htm", ".xml", ".svg",
  ".yml", ".yaml", ".toml", ".ini", ".env", ".sh", ".txt", ".gitignore",
  ".eslintrc", ".prettierrc", ".babelrc",
]);

export function isTextFile(rel: string): boolean {
  const ext = path.extname(rel).toLowerCase();
  if (ext === "") {
    const base = path.basename(rel).toLowerCase();
    return base.startsWith(".") || base === "license" || base === "readme";
  }
  return TEXT_EXT.has(ext);
}

export function languageForFile(rel: string): string {
  const ext = path.extname(rel).toLowerCase();
  return (
    {
      ".ts": "TypeScript",
      ".tsx": "TypeScript",
      ".js": "JavaScript",
      ".jsx": "JavaScript",
      ".mjs": "JavaScript",
      ".cjs": "JavaScript",
      ".json": "JSON",
      ".md": "Markdown",
      ".mdx": "Markdown",
      ".css": "CSS",
      ".scss": "SCSS",
      ".html": "HTML",
      ".svg": "SVG",
      ".yml": "YAML",
      ".yaml": "YAML",
      ".toml": "TOML",
      ".sh": "Shell",
    }[ext] ?? "Text"
  );
}
