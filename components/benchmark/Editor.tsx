"use client";

import { useState, useCallback, type JSX } from "react";
import { CopyIcon, CheckIcon } from "./Icons";
import { baseName, bytes, fmtKB, highlightSource, mdToHtml } from "@/lib/markdown";
import type { View } from "@/lib/types";

interface Props {
  filePath: string;
  content: string;
  view: View;
  onChangeView: (v: View) => void;
}

export function Editor({ filePath, content, view, onChangeView }: Props): JSX.Element {
  const [copied, setCopied] = useState(false);
  const lines = content.split("\n");
  const parts = filePath.split("/");

  const onCopy = useCallback(() => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(content);
    }
    setCopied(true);
    const t = setTimeout(() => setCopied(false), 1300);
    return () => clearTimeout(t);
  }, [content]);

  return (
    <section className="col editor">
      <div className="panehead">
        <span className="tab">
          <span className="tdot" />
          <span className="tnm">{baseName(filePath)}</span>
        </span>
        <span className="tab-actions">
          <span className="seg">
            <button
              type="button"
              className={view === "source" ? "active" : ""}
              onClick={() => onChangeView("source")}
            >
              Source
            </button>
            <button
              type="button"
              className={view === "preview" ? "active" : ""}
              onClick={() => onChangeView("preview")}
            >
              Preview
            </button>
          </span>
          <button
            type="button"
            className={`linkbtn${copied ? " done" : ""}`}
            onClick={onCopy}
          >
            {copied ? <CheckIcon /> : <CopyIcon />}
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>
        </span>
      </div>
      <div className="subbar">
        <span>benchmark_final</span>
        <span className="sep">/</span>
        {parts.map((p, i) => (
          <span key={i}>
            <span>{p}</span>
            {i < parts.length - 1 && <span className="sep">/</span>}
          </span>
        ))}
        <span className="meta">
          <span>{lines.length} lines</span>
          <span>{fmtKB(bytes(content))}</span>
          <span>Markdown</span>
        </span>
      </div>
      <div className="editor-body">
        {view === "preview" ? (
          <article
            className="md"
            dangerouslySetInnerHTML={{ __html: mdToHtml(content) }}
          />
        ) : (
          <div className="src">
            <div className="gutter">
              {lines.map((_, i) => i + 1).join("\n")}
            </div>
            <pre
              className="code"
              dangerouslySetInnerHTML={{ __html: highlightSource(content) }}
            />
          </div>
        )}
      </div>
    </section>
  );
}
