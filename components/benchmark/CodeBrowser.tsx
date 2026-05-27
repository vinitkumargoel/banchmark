"use client";

import { useEffect, useMemo, useState, type JSX } from "react";
import { ChevIcon, FileIcon, FolderIcon, CopyIcon, CheckIcon } from "./Icons";
import { fmtKB } from "@/lib/markdown";

interface TreeNode {
  name: string;
  path: string;
  type: "file" | "dir";
  size?: number;
  children?: TreeNode[];
}

interface FilePayload {
  path: string;
  size: number;
  language: string;
  content: string | null;
  binary: boolean;
  truncated?: boolean;
}

interface Props {
  agentId: string;
}

function pickInitialFile(nodes: TreeNode[]): string | null {
  const priority = ["src/App.tsx", "src/main.tsx", "src/index.tsx", "src/App.jsx", "package.json", "README.md"];
  const flat: TreeNode[] = [];
  const walk = (n: TreeNode[]) => n.forEach((x) => x.type === "dir" ? walk(x.children ?? []) : flat.push(x));
  walk(nodes);
  for (const p of priority) {
    const hit = flat.find((f) => f.path === p);
    if (hit) return hit.path;
  }
  return flat[0]?.path ?? null;
}

function TreeRow({
  node,
  depth,
  activePath,
  expanded,
  onToggle,
  onSelect,
}: {
  node: TreeNode;
  depth: number;
  activePath: string | null;
  expanded: Set<string>;
  onToggle: (p: string) => void;
  onSelect: (p: string) => void;
}): JSX.Element {
  const isDir = node.type === "dir";
  const isOpen = expanded.has(node.path);
  const isActive = activePath === node.path;
  return (
    <li>
      <button
        type="button"
        className={`row${!isDir && isActive ? " file active" : ""}`}
        style={{ paddingLeft: 10 + depth * 12 }}
        onClick={() => (isDir ? onToggle(node.path) : onSelect(node.path))}
      >
        {isDir ? (
          <>
            <span className={`chev${isOpen ? " open" : ""}`}><ChevIcon /></span>
            <span className="ic"><FolderIcon /></span>
          </>
        ) : (
          <>
            <span className="chev" style={{ visibility: "hidden" }}><ChevIcon /></span>
            <span className="ic"><FileIcon /></span>
          </>
        )}
        <span className="nm">{node.name}</span>
        {!isDir && node.size !== undefined && (
          <span className="sz">{fmtKB(node.size)}</span>
        )}
      </button>
      {isDir && isOpen && node.children && node.children.length > 0 && (
        <ul className="children">
          {node.children.map((c) => (
            <TreeRow
              key={c.path}
              node={c}
              depth={depth + 1}
              activePath={activePath}
              expanded={expanded}
              onToggle={onToggle}
              onSelect={onSelect}
            />
          ))}
        </ul>
      )}
    </li>
  );
}

export function CodeBrowser({ agentId }: Props): JSX.Element {
  const [tree, setTree] = useState<TreeNode[]>([]);
  const [root, setRoot] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<Set<string>>(new Set(["src"]));
  const [activePath, setActivePath] = useState<string | null>(null);
  const [file, setFile] = useState<FilePayload | null>(null);
  const [loadingTree, setLoadingTree] = useState(true);
  const [loadingFile, setLoadingFile] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let live = true;
    setLoadingTree(true);
    fetch(`/api/agent/${encodeURIComponent(agentId)}/tree`)
      .then((r) => r.json())
      .then((data) => {
        if (!live) return;
        setTree(data.tree ?? []);
        setRoot(data.root ?? null);
        const initial = pickInitialFile(data.tree ?? []);
        if (initial) setActivePath(initial);
      })
      .finally(() => live && setLoadingTree(false));
    return () => {
      live = false;
    };
  }, [agentId]);

  useEffect(() => {
    if (!activePath) return;
    let live = true;
    setLoadingFile(true);
    fetch(
      `/api/agent/${encodeURIComponent(agentId)}/file?path=${encodeURIComponent(activePath)}`,
    )
      .then((r) => r.json())
      .then((data) => live && setFile(data))
      .finally(() => live && setLoadingFile(false));
    return () => {
      live = false;
    };
  }, [agentId, activePath]);

  const toggle = (p: string) =>
    setExpanded((s) => {
      const next = new Set(s);
      if (next.has(p)) next.delete(p);
      else next.add(p);
      return next;
    });

  const fileCount = useMemo(() => {
    let n = 0;
    const walk = (nodes: TreeNode[]) =>
      nodes.forEach((x) => (x.type === "dir" ? walk(x.children ?? []) : n++));
    walk(tree);
    return n;
  }, [tree]);

  const onCopy = () => {
    if (file?.content && typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(file.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1300);
    }
  };

  const lines = (file?.content ?? "").split("\n");

  return (
    <main className="stage">
      <div className="col tree-col">
        <div className="panehead">
          <span className="ovl">Source</span>
          <span className="badge">{fileCount}</span>
        </div>
        {loadingTree ? (
          <div className="empty-state"><span className="ovl">Reading files…</span></div>
        ) : tree.length === 0 ? (
          <div className="empty-state"><span className="ovl">No source files</span></div>
        ) : (
          <ul className="tree" role="tree">
            {tree.map((n) => (
              <TreeRow
                key={n.path}
                node={n}
                depth={0}
                activePath={activePath}
                expanded={expanded}
                onToggle={toggle}
                onSelect={setActivePath}
              />
            ))}
          </ul>
        )}
        <div className="treefoot" title={root ?? ""}>
          {fileCount} files
        </div>
      </div>

      <section className="col editor">
        <div className="panehead">
          <span className="tab">
            <span className="tdot" />
            <span className="tnm">{activePath ?? "—"}</span>
          </span>
          <span className="tab-actions">
            <button
              type="button"
              className={`linkbtn${copied ? " done" : ""}`}
              onClick={onCopy}
              disabled={!file?.content}
            >
              {copied ? <CheckIcon /> : <CopyIcon />}
              <span>{copied ? "Copied" : "Copy"}</span>
            </button>
          </span>
        </div>
        <div className="subbar">
          <span>{activePath ? activePath.split("/").slice(0, -1).join("/") || "." : ""}</span>
          <span className="meta">
            {file && (
              <>
                <span>{lines.length} lines</span>
                <span>{fmtKB(file.size)}</span>
                <span>{file.language}</span>
              </>
            )}
          </span>
        </div>
        <div className="editor-body">
          {loadingFile ? (
            <div className="empty-state"><span className="ovl">Loading…</span></div>
          ) : !file ? (
            <div className="empty-state"><span className="ovl">Pick a file</span></div>
          ) : file.binary ? (
            <div className="empty-state">
              <span className="ovl">Binary file</span>
              <p>Preview not available · {fmtKB(file.size)}</p>
            </div>
          ) : (
            <div className="src">
              <div className="gutter">{lines.map((_, i) => i + 1).join("\n")}</div>
              <pre className="code">{file.content}</pre>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
