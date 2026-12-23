---
name: skill-master
description: Use when creating, editing, evaluating, or packaging reusable agent skills. Do not use for ordinary application code or one-off prompts.
---

# Skill Master

Create skills through a short authoring loop and a reproducible evaluation loop.
This file is a router. Read only the reference that matches the current decision.

## Operating modes

### Verified workflow

Use this mode for a skill that will be deployed, packaged, or called complete.
It follows RED → GREEN → REFACTOR:

1. Run a baseline before writing or editing the skill.
2. Write the smallest guidance that addresses the observed failure.
3. Run the same scenarios with the skill and inspect the results.
4. Close new loopholes, rerun, and only then package or optimize discovery.

The baseline is `without_skill` for a new skill. For an existing skill, snapshot
the old version and compare against that snapshot.

### Fast draft mode

Use this only when the user explicitly wants an exploratory draft or declines
evaluation. Produce a clearly marked draft. Do not call it verified, claim that
it improves behavior, or package it as ready. Offer the verified workflow next.

## Start by classifying the work

Capture the intended capability, trigger conditions, output contract, inputs,
dependencies, and success criteria. Classify the skill before choosing tests:

| Type       | Main question                                        | Useful test                                   |
| ---------- | ---------------------------------------------------- | --------------------------------------------- |
| Discipline | Will the agent follow a rule under pressure?         | Pressure scenario and rationalization capture |
| Technique  | Can the agent apply a method to a new case?          | Application and edge-case scenarios           |
| Pattern    | Can the agent recognize when a mental model applies? | Recognition, application, and counter-example |
| Reference  | Can the agent retrieve and apply the right fact?     | Retrieval and correctness assertions          |

For authoring structure, descriptions, naming, examples, and token budgets, read
[`references/authoring.md`](references/authoring.md). For baseline design, eval
execution, assertions, and iteration, read
[`references/testing.md`](references/testing.md). For rules that must survive
pressure, read [`references/discipline-skills.md`](references/discipline-skills.md).

## Verified workflow

### 1. Establish RED before editing

Write two or three realistic prompts that expose the intended behavior. Run them
without the new guidance, or against the old snapshot. Record choices,
omissions, workarounds, and rationalizations. A test that passes without the
skill does not show that the skill adds value.

Do not write the final instruction first and then invent a confirming test. If
the baseline does not exhibit the target failure, revise the scenario or stop.

### 2. Write GREEN guidance

Write a focused `SKILL.md` with valid `name` and `description`. The description
contains trigger conditions, not a workflow summary. Keep this file short and
move heavy references or reusable tools to bundled files.

Match the instruction form to the failure: prohibition and red flags for a rule
broken under pressure; a recipe or output contract for the wrong shape; a
required field for an omitted element; an observable predicate when behavior
depends on state.

### 3. Create and approve evals

Save prompts to `<skill>/evals/evals.json` with expected results and assertions
when they are objectively verifiable. For a discipline skill, record
`skill_type`, `baseline_failure`, `pressures`, and `rationalizations`. Field
shapes live in [`references/schemas.md`](references/schemas.md).

Run `eval-viewer/generate_prompt_review.py` and wait for the user to approve the
prompt set. Keep prompts realistic; bad prompts produce misleading benchmarks.

### 4. Run paired evaluations

Launch with-skill and baseline configurations together so timing and context
are comparable. Save each result in a sibling workspace by iteration and eval
name. Capture timing when each run completes.

Grade assertions with `text`, `passed`, and `evidence`. Prefer scripts for
deterministic checks. Aggregate with `scripts/aggregate_benchmark`, inspect
non-discriminating assertions, then open `eval-viewer/generate_review.py`.

### 5. Iterate from evidence

Read `feedback.json`, transcripts, grades, and the benchmark. Generalize from
repeated failures. Remove instructions that cause wasted work, explain important
reasons, and bundle a repeated helper into `scripts/` when runs reinvent it.

Repeat paired evaluation until the user is satisfied, feedback is empty, or
further changes stop improving the result.

### 6. Optimize and package last

After behavior is stable, optionally optimize the description with
`scripts/run_loop.py`. Use realistic should-trigger and near-miss queries,
compare held-out performance, and show the before/after description.

Run `scripts/quick_validate.py` and package with `scripts/package_skill.py` only
after the verified workflow is complete.

## Environment adaptations

If subagents or a browser are unavailable, run scenarios sequentially and use
the static viewers. A reduced environment changes evidence rigor; it does not
turn a fast draft into a verified result. Skip quantitative benchmarking only
when no meaningful baseline comparison is possible, and say so in the handoff.

## Safety and scope

Skills must be reusable guidance, not a narrative of one incident. Do not create
instructions for malware, unauthorized access, deception, or data exfiltration.
Preserve user changes outside the integration and never silently overwrite an
existing skill version used as a baseline.

## Reference map

- [`references/authoring.md`](references/authoring.md): anatomy, disclosure, SDO.
- [`references/testing.md`](references/testing.md): eval design, baseline, grading.
- [`references/discipline-skills.md`](references/discipline-skills.md): pressure tests and loopholes.
- [`references/schemas.md`](references/schemas.md): eval, run, grading, and benchmark JSON.
- [`agents/grader.md`](agents/grader.md), [`agents/analyzer.md`](agents/analyzer.md), [`agents/comparator.md`](agents/comparator.md): grading and comparison.
- `eval-viewer/` and `scripts/`: review UIs, evaluation, validation, and packaging.
