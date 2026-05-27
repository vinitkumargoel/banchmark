import type { JSX } from "react";
import Link from "next/link";
import { BrandGlyph } from "@/components/benchmark/Icons";
import { ProviderMark } from "@/components/benchmark/Logos";
import { AGENTS, FILE_ORDER, PROV_ORDER } from "@/lib/benchmark-data";

interface Benchmark {
  slug: string;
  title: string;
  description: string;
  state: "live" | "drafting" | "queued";
  meta: { label: string; value: string }[];
  href?: string;
  providers?: string[];
}

function orderedProviders(): string[] {
  const present = new Set(AGENTS.map((a) => a.provider));
  return PROV_ORDER.filter((p) => present.has(p)).concat(
    [...present].filter((p) => !PROV_ORDER.includes(p)),
  );
}

const BENCHMARKS: Benchmark[] = [
  {
    slug: "helixgrc",
    title: "HelixGRC — Governance Workbench",
    description:
      "Frontend agents asked to build the same multi-page GRC workbench from a fixed spec. Source, tasks, and per-agent build status.",
    state: "live",
    meta: [
      { label: "models", value: String(AGENTS.length) },
      {
        label: "providers",
        value: String(new Set(AGENTS.map((a) => a.provider)).size),
      },
      { label: "spec files", value: String(FILE_ORDER.length) },
    ],
    href: "/helixgrc",
    providers: orderedProviders(),
  },
];

function BenchmarkCard({ b }: { b: Benchmark }): JSX.Element {
  const inner = (
    <>
      <div className="bench-top">
        <span className="bench-glyph">
          <BrandGlyph />
        </span>
        <span className="bench-title">{b.title}</span>
        <span className={`bench-state${b.state === "live" ? " live" : ""}`}>
          {b.state}
        </span>
      </div>
      <p className="bench-desc">{b.description}</p>
      {b.providers && b.providers.length > 0 && (
        <div className="bench-providers" aria-label="Participating providers">
          {b.providers.map((p) => (
            <span className="bench-plogo" key={p} title={p} aria-label={p}>
              <ProviderMark provider={p} />
            </span>
          ))}
        </div>
      )}
      <div className="bench-meta">
        {b.meta.map((m) => (
          <span key={m.label}>
            <b>{m.value}</b> {m.label}
          </span>
        ))}
      </div>
    </>
  );
  if (b.href) {
    return (
      <Link className="bench-card" href={b.href}>
        {inner}
      </Link>
    );
  }
  return (
    <div className="bench-card" aria-disabled="true">
      {inner}
    </div>
  );
}

export default function HomePage(): JSX.Element {
  const live = BENCHMARKS.filter((b) => b.state === "live");
  const pending = BENCHMARKS.filter((b) => b.state !== "live");

  return (
    <div className="hub">
      <div className="rule" />
      <header className="topbar">
        <span className="brand">
          <span className="glyph">
            <BrandGlyph />
          </span>
          <span className="txt">
            <span className="mark">
              Vinit <b>Kumar</b>
            </span>
            <span className="sub">Frontend Agent Benchmark</span>
          </span>
        </span>
      </header>
      <main className="hub-main">
        <span className="hub-eyebrow">Benchmark Index</span>
        <h1>
          Real frontend builds, <b>run model by model.</b>
        </h1>
        <p className="lede">
          A personal suite of self-contained frontend build specs run against every
          serious coding model. Each benchmark fixes the stack, the design tokens,
          and the acceptance criteria — then ships exactly what each model produced.
          Pick a benchmark to browse the spec, the task slices, and the diff between
          models on the same real application.
        </p>

        <section className="hub-section">
          <div className="hub-section-h">
            <h2>Active</h2>
            <span className="count">
              {live.length} {live.length === 1 ? "benchmark" : "benchmarks"}
            </span>
          </div>
          <div className="bench-grid">
            {live.map((b) => (
              <BenchmarkCard key={b.slug} b={b} />
            ))}
          </div>
        </section>

        {pending.length > 0 && (
          <section className="hub-section">
            <div className="hub-section-h">
              <h2>In the queue</h2>
              <span className="count">
                {pending.length} planned
              </span>
            </div>
            <div className="bench-grid">
              {pending.map((b) => (
                <BenchmarkCard key={b.slug} b={b} />
              ))}
            </div>
          </section>
        )}
      </main>
      <footer className="hub-foot">
        <span>Vinit Kumar · Frontend Agent Benchmark · v0.1</span>
        <span className="r">
          <span>more benchmarks landing as they ship</span>
        </span>
      </footer>
    </div>
  );
}
