"use client";

import type { JSX, ReactNode } from "react";
import Link from "next/link";
import { ProviderMark } from "./Logos";

interface Props {
  backHref: string;
  backLabel?: string;
  modelName: string;
  provider: string;
  variant?: string;
  action?: { href: string; label: string; icon?: ReactNode };
}

function ArrowLeft(): JSX.Element {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 6l-6 6 6 6" />
    </svg>
  );
}

export function ModelTopbar({
  backHref,
  backLabel = "Back",
  modelName,
  provider,
  variant,
  action,
}: Props): JSX.Element {
  return (
    <header className="topbar mtopbar">
      <Link href={backHref} className="backlink" aria-label={backLabel}>
        <span className="backlink-ic"><ArrowLeft /></span>
        <span>{backLabel}</span>
      </Link>
      <div className="model-id">
        <span className="ac-logo" role="img" aria-label={`${provider} mark`}>
          <ProviderMark provider={provider} />
        </span>
        <span className="model-name">{modelName}</span>
        <span className="model-prov">{provider}{variant ? ` · ${variant}` : ""}</span>
      </div>
      <div className="topmeta">
        {action && (
          <Link href={action.href} className="iconbtn-text">
            {action.icon}
            <span>{action.label}</span>
          </Link>
        )}
      </div>
    </header>
  );
}
