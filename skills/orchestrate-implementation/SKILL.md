---
name: orchestrate-implementation
description: Use only when the user explicitly invokes `$orchestrate-implementation` to execute a written multi-task implementation plan in the current session. Do not activate automatically for ordinary implementation requests or plans.
---

# Orchestrate Implementation

Execute a written implementation plan by coordinating focused subagents. The
controller owns flow, workspace, integration, validation, recovery, and
reporting, plus a small controller fix in the integration workspace.

## Defaults

- Units: plan dependency graph; fewest units per wave.
- Parallelism: only waves that pass [`waves.md`](references/waves.md).
- Unit review: off by default; only auth, money, or migration; one final review.
- Workspace: current checkout when clean and sequential. Worktree when there is
  WIP, parallel work, or an explicit request (section 1).
- Max correction rounds: 2. Check focused evidence instead of re-running it.

Overrides: "revise todas as tasks", "sem review por task", "sem revisão final",
"rode sequencialmente", "use a branch atual". Structured config is only:

```yaml
parallel: auto # auto | off
worktree: auto # auto | current
max_fix_rounds: 2 # 0..2
```

## Invariants

- The controller may make a small fix in the integration workspace, about 20
  lines in 1–2 files, without a new subagent. Larger edits stay with
  implementers. Deterministic autofix may run and be committed separately.
  Both need no active writer.
- Never edit a subagent-owned worktree, even for a small fix or autofix. The
  unit worktree stays untouched. Reviewers remain read-only.
- Before replacing a writer, confirm it stopped, preserve changes, and transfer
  workspace/write-set ownership.
- Implementers, reviewers, and fixers do not spawn subagents.
- Never dispatch a subagent with an unapproved model (see Models).
- Run every validation required by the user, plan, spec, or repository policy.
  Full validation happens once after integration unless required earlier.
- Git is the source of truth. Persist resume state with
  [`recovery-state.md`](references/recovery-state.md).
- Nothing leaves the session without an explicit request: no merge, push, PR,
  PR/issue comment, or removal of the integration or user worktree.

## Models

| Role         | Also used for                            |
| ------------ | ---------------------------------------- |
| implement    | unit fixers and final fixers             |
| task review  | unit reviews and their scoped re-reviews |
| final review | final review and its scoped re-reviews   |

Resolve: user request, then a concrete configured default, otherwise propose
and request one approval. `auto`, `inherit`, omitted, or implicit defaults
never count. Do not save proposals between runs or escalate automatically.
Record requested model/effort; else requested/unconfirmed. Effort `n/a` if
unsupported. If resume is unavailable, dispatch anew with prior brief/findings.

## Preflight

Every unit needs acceptance criteria and focused validation. Derive missing
ones from the plan/spec, or stop and ask.

```text
Plan: <path>
Workspace: <current checkout | integration worktree | existing worktree>
Tasks: <N> -> Units: <M>; waves: <A -> [B || C] -> D | sequential>
Unit reviews: <high-risk units and reasons | none>
Final review: <enabled | disabled by request>; fix rounds: <0..2>
Models:
  implement: <model / effort>
  task review: <model / effort>
  final review: <model / effort>
Validation: per-unit focused; final <checks>
Overrides: <none | summary>
```

## 1. Resolve the workspace

```bash
git rev-parse --git-dir --git-common-dir
git status --porcelain
```

Check `git worktree list` for recovery state of the same plan and resume there.

| Condition                                               | Action                                |
| ------------------------------------------------------- | ------------------------------------- |
| clean current checkout, sequential, no explicit request | use the current checkout              |
| WIP, parallel work, or an explicit request              | use or create an integration worktree |
| already in a clean linked worktree for this run         | reuse it                              |
| linked worktree has unrelated uncommitted changes       | stop and report a blocker             |

On a clean default branch, create the task branch in place. `worktree: current`
keeps the current checkout.

## 2. Turn plan tasks into execution units

Task boundaries are requirements, not dispatch. Shape foundation, independent
branches, then closing wiring. Group small related tasks and keep a mapping
to source tasks.

## 3. Choose sequential vs parallel execution

Read [`waves.md`](references/waves.md) before a parallel wave. Uncertainty
serializes. `parallel: off` disables waves. On `429`/capacity failure, follow
that file. Parallel units get their own worktrees; sequential units share the
integration workspace. Qualifying waves then read
[`parallel-waves.md`](references/parallel-waves.md).

## 4. Dispatch implementers

Resume the previous implementer for a related sequential unit with the same
model if prior work passed and no writer is active. Fresh worker for unrelated
scope or confusion. Never reuse an implementer as its reviewer.

Native agent definitions: [`harness-mapping.md`](references/harness-mapping.md).
Use [`implementer-prompt.md`](references/implementer-prompt.md) with the
approved `implement` model/effort. Initial agents get a self-contained brief
and fresh context that does not inherit the parent chat when the harness can
isolate it. Git commands use an explicit directory.

- **DONE** — continue to section 5.
- **DONE_WITH_CONCERNS** — continue to section 5; concerns alone do not open
  unit review.
- **NEEDS_CONTEXT** — answer and resume; if unanswered, treat as BLOCKED.
- **BLOCKED** — independents continue; dependents stop.

## 5. Validate and review each unit

Check the focused-validation report and Git commits. Re-run only when evidence
is missing, ambiguous, or contradicted.

Unit review is off by default. Open it only for auth, money, or migration, or
an explicit plan/user request. A large diff alone does not open unit review.
`DONE_WITH_CONCERNS`, many areas, and ~400 changed lines are not triggers.
Other units are `deferred-to-final`, or `skipped` if final review is off.

Default reviewer: [`generic-reviewer-prompt.md`](references/generic-reviewer-prompt.md); `orchestrate-review` only on explicit request.

### Single-unit plans

One unit: focused and final validation, then ONE comprehensive review with the
`final review` model. No extra unit review of the same diff unless high risk
or the user asks.

### Finding gate

Material: correctness, security, data-integrity, or a violated requirement,
with reviewer evidence. Missing location/scenario/evidence is `unsupported`
and starts no fix. Else `non-blocking` unless requested. A material regression
blocks completion even if `out-of-scope`: bounded fix or BLOCKED. Rounds stop
at `max_fix_rounds`. Resume the original implementer unless unavailable or
confused. Scoped re-review checks previous findings and `fix_base..fix_head`.

A remaining material issue of about 20 lines in 1–2 files, with no active
writer, may be fixed by the controller in the integration workspace. Otherwise
send it to the implementer. Never use that shortcut in a unit worktree.

## 6. Integrate, validate, and finish

Integrate parallel waves via [`parallel-waves.md`](references/parallel-waves.md).
Run canonical final validation, then one consolidated final review unless
disabled. Final review fully inspects `deferred-to-final` units and checks
cross-unit integration for units that already passed unit review. Route a
single-unit finding to its implementer when resumable; otherwise a fixer.
Controller small-fix rule still applies. Revalidate, scoped re-review, pass
final validation, and summarize observations without a consolidation-only agent.

## 10. Finish

```text
Plan: <path>
Status: <complete | blocked>
Next action: <none | authorized fix/reversal owner | scope/risk question>
Units: <done/total>
Unit reviews: <reviewed>/<total> (<deferred> deferred to final; <skipped> skipped)
Final validation: <passed>
Final review: <passed | disabled by request>
Fix rounds used: <N>
Unresolved material blockers: <evidence and decision needed | none>
Optional observations: <short useful summary | none>
Branch: <branch>
Workspace: <path>
Head: <sha>
Run metrics: initial agents <N>; resumes <N>; waves <N>; active time <~t>; CI wait <~t | n/a>
```

Do not merge, push, create a PR, or remove the integration worktree unless
explicitly requested. PR/CI follow-up only on explicit request: record
`headSha`/`runId`, check CI once, arm one watcher, end waiting. On wake,
revalidate and scoped-review the delta. Without wake support, never loop on shell output polling.
