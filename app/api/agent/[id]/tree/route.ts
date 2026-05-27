import { NextRequest, NextResponse } from "next/server";
import { findAgent, readTree, resolveOutputDir } from "@/lib/agent-fs";

export const dynamic = "force-dynamic";

interface Ctx {
  params: Promise<{ id: string }>;
}

export async function GET(_req: NextRequest, ctx: Ctx): Promise<Response> {
  const { id } = await ctx.params;
  const agent = findAgent(id);
  if (!agent) return NextResponse.json({ error: "Unknown model" }, { status: 404 });

  const outDir = resolveOutputDir(agent);
  if (!outDir) {
    return NextResponse.json({
      agent: { id: agent.id, name: agent.name, provider: agent.provider },
      root: null,
      tree: [],
      message: "No output captured for this model.",
    });
  }

  const tree = await readTree(outDir);
  return NextResponse.json({
    agent: { id: agent.id, name: agent.name, provider: agent.provider },
    root: outDir,
    tree,
  });
}
