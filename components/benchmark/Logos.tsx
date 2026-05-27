import type { JSX } from "react";

/* Generic, monochrome provider marks (geometric monograms — not brand logos). */

const Anthropic = (): JSX.Element => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" aria-hidden>
    <path d="M12 4v16M5 8.5l14 7M5 15.5l14-7" />
  </svg>
);

const OpenAI = (): JSX.Element => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden>
    <circle cx={12} cy={12} r={7.5} />
    <circle cx={12} cy={12} r={2.6} />
  </svg>
);

const Google = (): JSX.Element => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinejoin="round" aria-hidden>
    <path d="M12 3.5 14 10l6.5 2-6.5 2-2 6.5-2-6.5L3.5 12 10 10z" />
  </svg>
);

const DeepSeek = (): JSX.Element => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" aria-hidden>
    <path d="M4 14c3-6 13-6 16 0" />
    <path d="M8 14a4 4 0 0 0 8 0" />
  </svg>
);

const Alibaba = (): JSX.Element => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden>
    <circle cx={11} cy={11} r={6.5} />
    <path d="m15.5 15.5 4 4" strokeLinecap="round" />
  </svg>
);

const MiniMax = (): JSX.Element => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.7}
    strokeLinejoin="round"
    strokeLinecap="round"
    aria-hidden
  >
    <path d="M4 19V5l4 6 4-6 4 6 4-6v14" />
  </svg>
);

const Xiaomi = (): JSX.Element => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinejoin="round" aria-hidden>
    <polygon points="12,3.5 19.5,7.75 19.5,16.25 12,20.5 4.5,16.25 4.5,7.75" />
    <circle cx={12} cy={12} r={2.4} />
  </svg>
);

const Unknown = (): JSX.Element => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden>
    <rect x={5} y={5} width={14} height={14} rx={3} />
    <path d="M9 12h6" />
  </svg>
);

export const PROVIDER_MARKS: Record<string, () => JSX.Element> = {
  Anthropic,
  OpenAI,
  Google,
  DeepSeek,
  Alibaba,
  MiniMax,
  Xiaomi,
  Unknown,
};

export function ProviderMark({ provider }: { provider: string }): JSX.Element {
  const Mark = PROVIDER_MARKS[provider] ?? Unknown;
  return <Mark />;
}
