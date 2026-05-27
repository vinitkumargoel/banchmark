# START — Running `pi` to build HelixGRC

Drive the build from the [`tasks/`](tasks/README.md) breakdown (sequencing + per-slice acceptance criteria),
not the raw [`PROPMT.md`](PROPMT.md). Run `pi` from this directory so it sees `PROPMT.md` and `tasks/`; it will
scaffold the actual app into `helixgrc/`.

## Main prompt (full autonomous run)

```
You are a staff frontend engineer building the HelixGRC application.

Source of truth:
- PROPMT.md — the complete build spec (stack, design tokens, domain model, all 15
  pages, interactions, constraints, anti-patterns, verification loop).
- tasks/ — the same spec sliced into 13 sequenced, verifiable issues.
  tasks/README.md has the dependency order and graph.

Goal: implement the ENTIRE application until every acceptance criterion in
tasks/01 through tasks/13 passes.

How to work:
1. Scaffold the app exactly as PROPMT.md "OUTPUT FORMAT" says (Vite + React 18 + TS
   in a `helixgrc/` folder), installing ONLY the fixed stack from PROPMT.md "STACK".
   No extra packages without a one-line justification in README.md "## Dependencies".
2. Implement the slices strictly in the dependency order from tasks/README.md
   (01 → 13). Finish one slice completely before starting the next.
3. For each slice:
   - Read the task file and implement every item under "Acceptance criteria",
     plus the PROPMT.md sections it references.
   - Honor ALL global constraints: TS strict / noUncheckedIndexedAccess /
     exactOptionalPropertyTypes, no `any` / `as any` / `@ts-ignore`, no file over
     220 lines, no unused imports/exports/vars, correct in BOTH light and dark
     themes, the design tokens + animation spec, and every "ANTI-PATTERNS" rule.
   - Run `npm run build` and fix until GREEN: zero TS errors, zero warnings.
     Run `npm run dev` and ensure no console errors/warnings on first paint.
   - Tick the checkboxes in the task file as you satisfy them, then commit, e.g.
     "feat(slice-05): controls library + composites + drawer".
4. Slice 13 is final verification + Final Report: run the full PROPMT.md
   "VERIFICATION LOOP", fix every issue, and produce the "FINAL REPORT".

Rules:
- Do NOT stop until all 13 task files are fully checked off and the build is green.
  If you run low on context, finish at a clean file boundary, commit, and state
  exactly which task/file to resume from.
- Do NOT edit PROPMT.md. Only edit task files to check off criteria.
- Read the relevant task file + referenced PROPMT.md sections each time rather than
  re-reading the whole spec.

Start with tasks/01.
```

## Resume prompt (if it stops partway)

A full ~15-page build will likely span multiple sessions even with a large context window. Resume with:

```
Continue the HelixGRC build in helixgrc/. Check `git log` and the checkboxes in
tasks/ to see what's done, then resume from the next unchecked task. Same rules
as before. Don't stop until tasks/13 is green.
```

## Alternative — one slice per session (more reliable)

Large autonomous runs tend to lose fidelity on the later slices. Feeding one task per session keeps each
focused. Swap in the task filename you want:

```
Implement tasks/05-controls-library-composites-drawer.md in the helixgrc/ app.
Follow its acceptance criteria and the PROPMT.md sections it references. Build must
be green (no any, no file >220 lines, no console errors), correct in both themes.
Check off the criteria in the task file and commit when done.
```

## Notes

- Run `pi` from this repo directory so it can read `PROPMT.md` and `tasks/`; the app is scaffolded into `helixgrc/`.
- Don't interrupt during the slice-13 verification loop — that's where it catches dark-mode / `any` / 220-line
  regressions across everything it built.
- Suggested order (from `tasks/README.md`): 01 → (02 ‖ 03) → 04 → 05 unlocks the fan-out (06–09, 11 in
  parallel; 10 needs only 03; 12 after 02) → 13 last.
