"use client";

import { useEffect, useMemo, useState, type JSX } from "react";
import { Topbar } from "./Topbar";
import { FileTree } from "./FileTree";
import { Editor } from "./Editor";
import { AgentsPanel } from "./AgentsPanel";
import { StatusBar } from "./StatusBar";
import type { Agent, FilesMap, Theme, View } from "@/lib/types";

interface Props {
  files: FilesMap;
  fileOrder: string[];
  agents: Agent[];
  providerOrder: string[];
  initialFile: string;
}

export function BenchmarkApp({
  files,
  fileOrder,
  agents,
  providerOrder,
  initialFile,
}: Props): JSX.Element {
  const [theme, setTheme] = useState<Theme>("light");
  const [file, setFile] = useState<string>(initialFile);
  const [view, setView] = useState<View>("source");
  const [tasksOpen, setTasksOpen] = useState<boolean>(true);

  useEffect(() => {
    const stored = (localStorage.getItem("bench-theme") as Theme | null) ?? "light";
    setTheme(stored);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("bench-theme", theme);
  }, [theme]);

  const providerCount = useMemo(
    () => new Set(agents.map((a) => a.provider)).size,
    [agents],
  );

  const content = files[file] ?? "";

  return (
    <div className="app">
      <div className="rule" />
      <Topbar
        docCount={fileOrder.length}
        agentCount={agents.length}
        providerCount={providerCount}
        theme={theme}
        onToggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")}
      />
      <main className="stage">
        <FileTree
          files={files}
          order={fileOrder}
          activeFile={file}
          tasksOpen={tasksOpen}
          onSelectFile={setFile}
          onToggleTasks={() => setTasksOpen((v) => !v)}
        />
        <Editor
          filePath={file}
          content={content}
          view={view}
          onChangeView={setView}
        />
        <AgentsPanel agents={agents} providerOrder={providerOrder} />
      </main>
      <StatusBar
        filePath={file}
        content={content}
        view={view}
        theme={theme}
        totalAgents={agents.length}
      />
    </div>
  );
}
