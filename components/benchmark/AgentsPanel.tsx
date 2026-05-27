"use client";

import type { JSX } from "react";
import { AgentCard } from "./AgentCard";
import { ProviderMark } from "./Logos";
import type { Agent } from "@/lib/types";

interface Props {
  agents: Agent[];
  providerOrder: string[];
}

export function AgentsPanel({ agents, providerOrder }: Props): JSX.Element {
  const groups: Record<string, Agent[]> = {};
  for (const a of agents) {
    (groups[a.provider] ??= []).push(a);
  }
  const ordered = providerOrder
    .filter((p) => groups[p])
    .concat(Object.keys(groups).filter((p) => !providerOrder.includes(p)));

  const counts = agents.reduce<Record<string, number>>((acc, a) => {
    acc[a.status] = (acc[a.status] ?? 0) + 1;
    return acc;
  }, {});
  const providerCount = new Set(agents.map((a) => a.provider)).size;

  let idx = 0;
  return (
    <aside className="col agents-col">
      <div className="panehead">
        <span className="ovl">Models Evaluated</span>
        <span className="badge">{agents.length}</span>
      </div>
      <div className="agents-sub">
        <b>{counts.complete ?? 0}</b> complete · <b>{counts.empty ?? 0}</b> no output ·{" "}
        <b>{providerCount}</b> providers
      </div>
      <div className="note">
        <b>Click a model</b> to view its built app and the code it generated.
      </div>
      <div className="agent-scroll">
        {ordered.map((prov) => {
          const list = (groups[prov] ?? []).slice().sort((a, b) => b.files - a.files);
          return (
            <div className="grp" key={prov}>
              <div className="grp-h">
                <span className="plogo" aria-hidden>
                  <ProviderMark provider={prov} />
                </span>
                <span className="ovl">{prov}</span>
                <span className="line" />
                <span className="ovl">{list.length}</span>
              </div>
              {list.map((a) => (
                <AgentCard key={a.id} agent={a} index={idx++} />
              ))}
            </div>
          );
        })}
      </div>
    </aside>
  );
}
