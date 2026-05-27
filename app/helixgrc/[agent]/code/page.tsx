import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { JSX } from "react";
import { ModelTopbar } from "@/components/benchmark/ModelTopbar";
import { CodeBrowser } from "@/components/benchmark/CodeBrowser";
import { findAgent, resolveOutputDir } from "@/lib/agent-fs";

interface Props {
  params: Promise<{ agent: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { agent: id } = await params;
  const agent = findAgent(id);
  return {
    title: agent ? `${agent.name} · Code · HelixGRC` : "Model · HelixGRC",
  };
}

function EyeIcon(): JSX.Element {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx={12} cy={12} r={3} />
    </svg>
  );
}

export default async function ModelCodePage({ params }: Props): Promise<JSX.Element> {
  const { agent: id } = await params;
  const agent = findAgent(id);
  if (!agent) notFound();

  const outDir = resolveOutputDir(agent);
  const hasOutput = outDir !== null;

  return (
    <div className="app model-app">
      <div className="rule" />
      <ModelTopbar
        backHref={`/helixgrc/${encodeURIComponent(agent.id)}`}
        backLabel="Back to build"
        modelName={agent.name}
        provider={agent.provider}
        variant={agent.variant}
        action={
          hasOutput
            ? {
                href: `/helixgrc/${encodeURIComponent(agent.id)}`,
                label: "View build",
                icon: <EyeIcon />,
              }
            : undefined
        }
      />
      <div className="build-subbar">
        <span className="ovl">Generated code</span>
        <span className="sep">·</span>
        <span>{agent.output === "—" ? "no output captured" : agent.output}</span>
        <span className="sep">·</span>
        <span>{agent.files} files</span>
        <span className="r">
          <span className="ovl">Excluded</span>
          <span>node_modules · dist · lockfiles · .grill-me</span>
        </span>
      </div>
      {hasOutput ? (
        <CodeBrowser agentId={agent.id} />
      ) : (
        <div className="build-empty">
          <div>
            <div className="ovl">No output</div>
            <h2>This model did not produce code to browse.</h2>
          </div>
        </div>
      )}
    </div>
  );
}
