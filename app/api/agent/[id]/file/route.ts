import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import {
  findAgent,
  isTextFile,
  languageForFile,
  resolveOutputDir,
  safeJoin,
} from "@/lib/agent-fs";

export const dynamic = "force-dynamic";

const MAX_BYTES = 512 * 1024;

interface Ctx {
  params: Promise<{ id: string }>;
}

export async function GET(req: NextRequest, ctx: Ctx): Promise<Response> {
  const { id } = await ctx.params;
  const agent = findAgent(id);
  if (!agent) return NextResponse.json({ error: "Unknown model" }, { status: 404 });

  const outDir = resolveOutputDir(agent);
  if (!outDir) {
    return NextResponse.json({ error: "No output for this model" }, { status: 404 });
  }

  const rel = req.nextUrl.searchParams.get("path") ?? "";
  if (!rel) return NextResponse.json({ error: "Missing path" }, { status: 400 });

  const full = safeJoin(outDir, rel);
  if (!full) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  let stat;
  try {
    stat = await fs.stat(full);
  } catch {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  if (!stat.isFile())
    return NextResponse.json({ error: "Not a file" }, { status: 400 });

  if (!isTextFile(rel)) {
    return NextResponse.json({
      path: rel,
      size: stat.size,
      language: "Binary",
      content: null,
      binary: true,
    });
  }

  const truncated = stat.size > MAX_BYTES;
  const buf = await fs.readFile(full);
  const content = truncated
    ? buf.subarray(0, MAX_BYTES).toString("utf8") + "\n\n… [truncated] …"
    : buf.toString("utf8");

  return NextResponse.json({
    path: rel,
    size: stat.size,
    language: languageForFile(rel),
    content,
    binary: false,
    truncated,
  });
}
