"use client";

import type { JSX } from "react";
import Link from "next/link";
import { ProviderMark } from "./Logos";
import type { Agent } from "@/lib/types";

interface Props {
  agent: Agent;
  index: number;
}

const STATUS_LABEL: Record<Agent["status"], string> = {
  complete: "complete",
  partial: "partial",
  empty: "no output",
};

export function AgentCard({ agent, index }: Props): JSX.Element {
  const statusLabel = STATUS_LABEL[agent.status];
  const href = `/helixgrc/${encodeURIComponent(agent.id)}`;
  return (
    <Link
      href={href}
      className="agent-card"
      style={{ animationDelay: `${index * 18}ms` }}
      aria-label={`Open ${agent.name} build by ${agent.provider}`}
    >
      <div className="ac-top">
        <span className="ac-logo" role="img" aria-label={`${agent.provider} mark`}>
          <ProviderMark provider={agent.provider} />
        </span>
        <span className="ac-name">{agent.name}</span>
        <span className={`status ${agent.status}`}>
          <i />
          {statusLabel}
        </span>
      </div>
      <div className="ac-meta">
        <span>{agent.output}</span>
        <span className="sep">·</span>
        {agent.status === "empty" ? (
          <span>—</span>
        ) : (
          <span className="files">
            <b>{agent.files}</b> files
          </span>
        )}
        <span className="chip">{agent.variant}</span>
      </div>
    </Link>
  );
}
