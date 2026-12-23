# repo-governance eval evidence

This directory stores inspectable artifacts. Summaries in `iteration-2.md` and
`iteration-3.md` are indexes, not proof.

## Prompt approval

- `prompt-review/iteration-1-prompt-review.html` is the authoring viewer for the
  original five prompts.
- `prompt-review/iteration-4-prompt-review.html` is the viewer for the current
  `evals.json`, including the fixtures added after the PR 24 review.
- No downloaded approval JSON or `feedback.json` was saved. Human approval of
  the prompt set cannot be reconstructed from a stored artifact. That gap is
  recorded here instead of inventing an approval file.

## What can be inspected

| Iteration | Present | Missing |
| --- | --- | --- |
| 1 | Paired `transcript.md`, output files, and later `grading.json` written from those artifacts | Runtime `grading.json`; prompt-approval JSON |
| 2 | With-skill transcripts, outputs, and later `grading.json` for setup-propose, L0 apply, and CASA | Without-skill reruns; audit and near-miss were not re-run |
| 3 | With-skill `result.md`, workspace files, and later `grading.json`; Node without-skill pair | Full Task transcripts; the first failed audit run was overwritten by the passing rerun |
| 4 | Transcripts, workspaces, and `grading.json` for the post-review skill | Prompt-approval JSON; without-skill reruns for firmware, Python+CAD, and generic stack |

## Iteration 4 isolation

The first without-skill runs for `casa-keep-hooks-and-ci` and
`monorepo-php-bun-root-aliases` are kept under `without_skill_contaminated/`.
Child transcripts show those agents read
`/tmp/repo-governance-runs/iteration-4/skill/` despite the without-skill prompt.
The CASA agent also read the with-skill workspace. The monorepo agent also read
the with-skill `result.md`. Those runs are not valid baselines.

Clean reruns live under `without_skill_clean/`. Those agents did not load
`repo-governance` skill files. Both still read the PR 24 review files in the
coordinator agent store, so they are not fully isolated from the review notes.

Original evals were rerun in isolated `/tmp/rg-eval-iter4-*` directories.

## Reproduction

Runs used Composer 2.5 subagents in isolated workspaces. Those `/tmp`
directories are not part of Git. The copied transcripts, `result.md` files,
workspace outputs, and `grading.json` files in this directory are the
inspectable record.

The generic-stack proof installed `just` 1.60.0 under the eval run `bin/`.
That binary is not committed. With that `bin/` on `PATH`, `make check:ci` in
the copied generic workspace exits 0. Without `just` on `PATH`, the same
Makefile exits 127.
