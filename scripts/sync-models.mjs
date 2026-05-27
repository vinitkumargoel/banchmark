#!/usr/bin/env node
/**
 * Copy each benchmarked agent's output into this repo so the app is a single
 * deployable artifact. Reads lib/data/agents.json, walks the source path, and
 * writes a sanitised copy to ./models/<id>/.
 *
 * Excludes: node_modules, package-lock.json, yarn.lock, pnpm-lock.yaml,
 *           .git, .DS_Store, .grill-me, .turbo, .cache, .next, .vscode, .idea
 */

import { promises as fs } from "node:fs";
import path from "node:path";
import url from "node:url";

const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");

const SOURCE_BASE =
  process.env.BENCHMARK_BASE ||
  "/Users/homepc/Official/work/personal/banchmark";

const DEST_BASE = path.join(repoRoot, "models");

const EXCLUDE = new Set([
  "node_modules",
  ".git",
  ".gitignore",
  ".next",
  ".turbo",
  ".cache",
  ".vscode",
  ".idea",
  ".DS_Store",
  ".grill-me",
  "package-lock.json",
  "yarn.lock",
  "pnpm-lock.yaml",
]);

const agents = JSON.parse(
  await fs.readFile(path.join(repoRoot, "lib/data/agents.json"), "utf8"),
);

function resolveSrc(agent) {
  const out = (agent.output || "").trim();
  if (!out || out === "—" || out === "-") return null;
  const folder = agent.folder; // preserve trailing whitespace on disk
  const root = path.join(SOURCE_BASE, folder);
  if (out === "(root)/" || out === "(root)") return root;
  return path.join(root, out.replace(/\/+$/, ""));
}

async function exists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function copyRecursive(src, dest, stats) {
  const entries = await fs.readdir(src, { withFileTypes: true });
  await fs.mkdir(dest, { recursive: true });
  for (const e of entries) {
    if (EXCLUDE.has(e.name)) continue;
    const s = path.join(src, e.name);
    const d = path.join(dest, e.name);
    if (e.isDirectory()) {
      await copyRecursive(s, d, stats);
    } else if (e.isFile()) {
      await fs.copyFile(s, d);
      stats.files++;
      const st = await fs.stat(s);
      stats.bytes += st.size;
    }
  }
}

await fs.mkdir(DEST_BASE, { recursive: true });

let okCount = 0;
let skipCount = 0;
let totalFiles = 0;
let totalBytes = 0;

for (const agent of agents) {
  const src = resolveSrc(agent);
  if (!src) {
    console.log(`· skip ${agent.id} — no output declared`);
    skipCount++;
    continue;
  }
  if (!(await exists(src))) {
    console.log(`! skip ${agent.id} — source not found: ${src}`);
    skipCount++;
    continue;
  }
  const dest = path.join(DEST_BASE, agent.id);
  await fs.rm(dest, { recursive: true, force: true });
  const stats = { files: 0, bytes: 0 };
  process.stdout.write(`· ${agent.id} ← ${path.relative(SOURCE_BASE, src)} … `);
  await copyRecursive(src, dest, stats);
  console.log(`${stats.files} files, ${(stats.bytes / 1024).toFixed(0)} KB`);
  okCount++;
  totalFiles += stats.files;
  totalBytes += stats.bytes;
}

console.log("");
console.log(`copied ${okCount} models, skipped ${skipCount}`);
console.log(`${totalFiles} files, ${(totalBytes / 1024 / 1024).toFixed(1)} MB`);
console.log(`destination: ${path.relative(repoRoot, DEST_BASE)}/`);
