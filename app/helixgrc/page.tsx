import type { Metadata } from "next";
import { BenchmarkApp } from "@/components/benchmark/BenchmarkApp";
import { FILES, AGENTS, FILE_ORDER, PROV_ORDER } from "@/lib/benchmark-data";

export const metadata: Metadata = {
  title: "HelixGRC · Agent Workbench",
  description:
    "15-model frontend agent benchmark for HelixGRC — spec, task slices, and per-agent build status.",
};

export default function HelixGRCPage() {
  return (
    <BenchmarkApp
      files={FILES}
      fileOrder={FILE_ORDER}
      agents={AGENTS}
      providerOrder={PROV_ORDER}
      initialFile="START.md"
    />
  );
}
