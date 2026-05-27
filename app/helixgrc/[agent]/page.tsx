import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { JSX } from "react";
import { ModelTopbar } from "@/components/benchmark/ModelTopbar";
import { findAgent, resolveOutputDir } from "@/lib/agent-fs";

interface Props {
  params: Promise<{ agent: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { agent: id } = await params;
  const agent = findAgent(id);
  return {
    title: agent ? `${agent.name} · Build · HelixGRC` : "Model · HelixGRC",
  };
}

function CodeIcon(): JSX.Element {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" />
    </svg>
  );
}

export default async function ModelBuildPage({ params }: Props): Promise<JSX.Element> {
  const { agent: id } = await params;
  const agent = findAgent(id);
  if (!agent) notFound();

  const outDir = resolveOutputDir(agent);
  const hasOutput = outDir !== null;
  const buildSrc = `/agent-build/${encodeURIComponent(agent.id)}/`;

  return (
    <div className="app model-app">
      <div className="rule" />
      <ModelTopbar
        backHref="/helixgrc"
        backLabel="Back to benchmark"
        modelName={agent.name}
        provider={agent.provider}
        variant={agent.variant}
        action={
          hasOutput
            ? {
                href: `/helixgrc/${encodeURIComponent(agent.id)}/code`,
                label: "View code",
                icon: <CodeIcon />,
              }
            : undefined
        }
      />
      <div className="build-subbar">
        <span className="ovl">Build preview</span>
        <span className="sep">·</span>
        <span>{agent.output === "—" ? "no output captured" : agent.output}</span>
        <span className="sep">·</span>
        <span>{agent.files} files</span>
        <span className="r">
          <span className="ovl">Status</span>
          <span className={`status ${agent.status}`}><i />{agent.status === "empty" ? "no output" : agent.status}</span>
        </span>
      </div>
      <main className="build-stage">
        {hasOutput ? (
          <iframe
            className="build-frame"
            src={buildSrc}
            title={`${agent.name} build preview`}
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          />
        ) : (
          <div className="build-empty">
            <div>
              <div className="ovl">No output</div>
              <h2>This model did not produce a buildable project.</h2>
              <p>Nothing to preview. Other models in the benchmark may have results.</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
