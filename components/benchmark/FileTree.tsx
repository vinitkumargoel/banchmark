"use client";

import type { JSX } from "react";
import { ChevIcon, FileIcon, FolderIcon } from "./Icons";
import { baseName, bytes, fmtKB } from "@/lib/markdown";
import type { FilesMap } from "@/lib/types";

interface Props {
  files: FilesMap;
  order: string[];
  activeFile: string;
  tasksOpen: boolean;
  onSelectFile: (path: string) => void;
  onToggleTasks: () => void;
}

interface RowProps {
  path: string;
  files: FilesMap;
  active: boolean;
  onSelect: (path: string) => void;
}

function FileRow({ path, files, active, onSelect }: RowProps): JSX.Element {
  return (
    <li>
      <button
        className={`row file${active ? " active" : ""}`}
        onClick={() => onSelect(path)}
        type="button"
      >
        <span className="ic">
          <FileIcon />
        </span>
        <span className="nm">{baseName(path)}</span>
        <span className="sz">{fmtKB(bytes(files[path] ?? ""))}</span>
      </button>
    </li>
  );
}

export function FileTree({
  files,
  order,
  activeFile,
  tasksOpen,
  onSelectFile,
  onToggleTasks,
}: Props): JSX.Element {
  const top = order.filter((p) => !p.includes("/"));
  const tasks = order.filter((p) => p.startsWith("tasks/"));

  return (
    <div className="col tree-col">
      <div className="panehead">
        <span className="ovl">Specification</span>
        <span className="badge">{order.length}</span>
      </div>
      <ul className="tree" role="tree">
        {top.map((p) => (
          <FileRow
            key={p}
            path={p}
            files={files}
            active={activeFile === p}
            onSelect={onSelectFile}
          />
        ))}
        <li>
          <button
            className="row"
            onClick={onToggleTasks}
            aria-expanded={tasksOpen}
            type="button"
          >
            <span className={`chev${tasksOpen ? " open" : ""}`}>
              <ChevIcon />
            </span>
            <span className="ic">
              <FolderIcon />
            </span>
            <span className="nm">tasks</span>
            <span className="sz" style={{ opacity: 1 }}>
              {tasks.length}
            </span>
          </button>
          {tasksOpen && (
            <ul className="children">
              {tasks.map((p) => (
                <FileRow
                  key={p}
                  path={p}
                  files={files}
                  active={activeFile === p}
                  onSelect={onSelectFile}
                />
              ))}
            </ul>
          )}
        </li>
      </ul>
      <div className="treefoot">
        {order.length} documents · 1 task suite
      </div>
    </div>
  );
}
