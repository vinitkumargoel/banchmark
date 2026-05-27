# Vinit Kumar — Frontend Agent Benchmark

A personal benchmark suite that runs leading coding models against the same
real-world frontend build spec. Each benchmark fixes the stack, the design
tokens, and the acceptance criteria — then ships exactly what each model
produced, side by side, on a single hub.

This is not a leaderboard. There are no synthetic scores. Every model gets
the same prompt, the same task slices, the same component library, and the
same dataset; the output is a real, browsable application. Compare them as
you would compare two pull requests for the same feature.

## What's in the box

- A Next.js hub (`/`) that lists active benchmarks.
- A per-benchmark workbench (`/<benchmark>`) with the source spec, task
  slices, file tree, and a model picker that previews each agent's build
  in an embedded iframe.
- A `models/<id>/dist/` directory per agent containing the built artifact
  exactly as it came out of the run — no patching, no reshuffle.

## First benchmark — HelixGRC

A multi-page Governance / Risk / Compliance workbench. Spec is in
[`PROPMT.md`](PROPMT.md); task breakdown is in [`tasks/`](tasks). All eleven
models received the same prompt and the same `tasks/` sequence.

| Provider  | Models                                                       |
| --------- | ------------------------------------------------------------ |
| Anthropic | Claude Opus 4.7, Claude Sonnet 4.6                           |
| OpenAI    | GPT-5.3, GPT-5.3 Spark, GPT-5.4, GPT-5.4 Mini, GPT-5.5       |
| DeepSeek  | DeepSeek V4 Flash, DeepSeek V4 Pro                           |
| Xiaomi    | MiMo V2.5, MiMo V2.5 Pro                                     |

Each model's full output lives under [`models/`](models). The Next app
mounts these as embedded SPAs with a generic BrowserRouter shim so the
intended client-side routing keeps working under a path prefix.

## Run it locally

```sh
npm install
npm run dev
# open http://localhost:3000
```

The previews are static `dist/` bundles, so the dev server is enough — no
per-model build step required.

## Layout

```
app/                    # Next.js App Router — hub, benchmark page, agent iframe routes
components/benchmark/   # Hub + workbench React components, provider marks
lib/                    # AGENTS, FILE_ORDER, PROV_ORDER, benchmark metadata
lib/data/agents.json    # Source of truth for which models are wired up
models/<id>/            # Each model's complete build output (dist/, src/, etc.)
scripts/sync-models.mjs # Pulls a model's directory into models/ for inclusion
tasks/                  # Per-slice acceptance criteria and sequencing
PROPMT.md               # The single-shot build prompt every model received
START.md                # Notes on how the original runs were driven
```

## Adding a new model

1. Drop the agent's output directory under `models/<id>/` (a Vite/Next build
   with a `dist/` is ideal).
2. Append an entry to `lib/data/agents.json` with `id`, `folder`, `name`,
   `provider`, `variant`, and `files`.
3. Restart the dev server. The hub, the workbench, the model picker, and
   the iframe route all read from `agents.json`.

## Adding a new benchmark

1. Pick a slug, drop the spec and `tasks/` under a new top-level folder.
2. Add a `Benchmark` entry to the array in `app/page.tsx`.
3. Wire its detail page the same way `/helixgrc` is wired.

## Status

- HelixGRC — live, 11 models, 4 providers.
- More benchmarks land as they ship; the hub's queued section appears only
  when there is something real to put in it.

— Vinit Kumar
