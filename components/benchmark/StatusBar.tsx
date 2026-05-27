"use client";

import type { JSX } from "react";
import { bytes, fmtKB } from "@/lib/markdown";
import type { Theme, View } from "@/lib/types";

interface Props {
  filePath: string;
  content: string;
  view: View;
  theme: Theme;
  totalAgents: number;
}

export function StatusBar({
  filePath,
  content,
  view,
  theme,
  totalAgents,
}: Props): JSX.Element {
  return (
    <footer className="statusbar">
      <b>{filePath}</b>
      <span>{content.split("\n").length} lines</span>
      <span>{fmtKB(bytes(content))}</span>
      <span>{view}</span>
      <span className="r">
        <span>{totalAgents} models benchmarked</span>
        <span>
          theme <b>{theme}</b>
        </span>
      </span>
    </footer>
  );
}
