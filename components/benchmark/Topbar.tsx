"use client";

import type { JSX } from "react";
import Link from "next/link";
import { BrandGlyph, SunIcon, MoonIcon } from "./Icons";
import type { Theme } from "@/lib/types";

interface Props {
  docCount: number;
  agentCount: number;
  providerCount: number;
  theme: Theme;
  onToggleTheme: () => void;
}

export function Topbar({
  docCount,
  agentCount,
  providerCount,
  theme,
  onToggleTheme,
}: Props): JSX.Element {
  return (
    <header className="topbar">
      <Link href="/" className="brand" aria-label="HelixGRC Benchmark home">
        <span className="glyph">
          <BrandGlyph />
        </span>
        <span className="txt">
          <span className="mark">
            Helix<b>GRC</b>
          </span>
          <span className="sub">Frontend Agent Benchmark</span>
        </span>
      </Link>
      <div className="topmeta">
        <span className="stat">
          <b>{docCount}</b> documents
        </span>
        <span className="stat">
          <b>{agentCount}</b> agents · <b>{providerCount}</b> providers
        </span>
        <button
          className="iconbtn"
          aria-label="Toggle theme"
          onClick={onToggleTheme}
          type="button"
        >
          {theme === "dark" ? <SunIcon /> : <MoonIcon />}
        </button>
      </div>
    </header>
  );
}
