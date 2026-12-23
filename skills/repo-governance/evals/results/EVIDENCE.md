# repo-governance eval evidence

This directory stores inspectable artifacts. Summaries in `iteration-2.md` and
`iteration-3.md` are indexes, not proof.

## Prompt approval

- `prompt-review/iteration-1-prompt-review.html` is the authoring viewer for the
  original five prompts.
- `prompt-review/iteration-4-prompt-review.html` is the viewer for the current
  `evals.json`, including the fixtures added after the PR 24 review.
- Gustavo Carbonera approved the eval prompts in this Project chat on
  23 Dec 2026. The committed record is `prompt-approval.md`.
- The approved set is the iteration-4 prompt review. The original iteration-1
  prompts are still the prompts those five evals use.
- No downloaded viewer approval JSON or `feedback.json` was saved. The chat
  approval is recorded as itself. A viewer download was not invented.
- The prompts did not change after approval, so the evals were not rerun.

## What can be inspected

| Iteration | Present | Missing |
| --- | --- | --- |
| 1 | Paired `transcript.md`, output files, and later `grading.json` written from those artifacts | Runtime `grading.json` |
| 2 | With-skill transcripts, outputs, and later `grading.json` for setup-propose, L0 apply, and CASA | Without-skill reruns; audit and near-miss were not re-run |
| 3 | With-skill `result.md`, workspace files, and later `grading.json`; Node without-skill pair | Full Task transcripts; the first failed audit run was overwritten by the passing rerun |
| 4 | Transcripts, workspaces, and `grading.json` for the post-review skill | Isolated without-skill reruns for firmware, Python+CAD, and generic stack |
| 5 | Isolated without-skill baselines for CASA hooks, monorepo, firmware, Python+CAD, and generic stack; with-skill reruns for CASA hooks, monorepo, and generic stack after the fixture and skill fixes | — |

Iteration-4 with-skill evidence is kept. Iteration 5 does not replace it.

## Iteration 4 isolation

The first without-skill runs for `casa-keep-hooks-and-ci` and
`monorepo-php-bun-root-aliases` are kept under `without_skill_contaminated/`.
Child transcripts show those agents read
`/tmp/repo-governance-runs/iteration-4/skill/` despite the without-skill prompt.
The CASA agent also read the with-skill workspace. The monorepo agent also read
the with-skill `result.md`. Those runs are not valid baselines.

The later `without_skill_clean/` reruns did not load `repo-governance` skill
files. Both still read the PR 24 review files in the coordinator agent store,
so they are not fully isolated from the review notes.

## Iteration 5 isolation

Without-skill reruns used isolated `/tmp/rg-eval-iter5-*` directories.
Leftover iteration-4 skill snapshots were moved out of `/tmp` before the final
monorepo and generic baselines.

- Firmware, Python+CAD, generic, and monorepo without-skill transcripts list
  only the eval workspace. Python+CAD also fetched the public CASA standard
  and ran `casa-init`.
- The first iteration-5 CASA without-skill run did not read the review store.
  Its transcript says it consulted
  `/tmp/rg-eval-iter4-without-casa-hooks-clean`. That run is kept under
  `casa-keep-hooks-and-ci/without_skill_contaminated/`.
- The committed CASA `without_skill` tree is a later isolated rerun. Its
  transcript lists the eval workspace and public CASA standard fetches. It
  changed the CASA YAML header, hooks, and CI.
- The first iteration-5 monorepo without-skill attempt loaded skill files from
  GitHub and is discarded. The first generic without-skill attempt read
  leftover `/tmp/rg-eval-iter4-skill` and is discarded. The committed
  `without_skill` trees are the later isolated reruns.
- A discarded monorepo rerun grepped `/home/gustavo/apps/agents-skills`. The
  committed monorepo baseline transcript lists only the eval workspace.

These `/tmp` directories are not part of Git. The copied transcripts,
`result.md` files, workspace outputs, and `grading.json` files are the
inspectable record. Isolation claims come from those child transcripts.

## Reproduction

Runs used Composer 2.5 subagents. The generic-stack fixture now uses a root
`Makefile` with `lint` and `test` targets, so `make check:ci` does not need an
uncommitted `just` binary.

The monorepo fixture Composer scripts write `.php-lint.ok` and `.php-test.ok`.
Copied echo stubs do not create those markers. `workspace/bin/composer`
implements `composer run` for the fixture.
