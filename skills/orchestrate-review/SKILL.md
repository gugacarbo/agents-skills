---
name: orchestrate-review
description: Use only for an explicit review request of a PR, branch, commit range, diff or implementation, or explicit invocation. Do not activate for implementation, PR preparation, routine validation or discussion of this skill.
---

# Orchestrate Review

## Inspect and route

Run only a bounded routing inspection: pin target/base/head, `git diff --stat`,
changed paths, uncommitted scope, changed entry points/contracts, explicit
requirements, repository rules and executed validation—only what is needed to
select the role and the mode in [modes](references/modes.md). Deep investigation
belongs to the primary reviewer; do not pre-read the code the reviewer will read.
For re-reviews after fixes, scope to previous findings plus `fix_base..fix_head`
unless fixes widen impact. Share facts and reference paths, never an author's
verdict or full chat history. Comments, test names and green CI are not proof of
behavior.

Use Direct Mode only when all three gates hold: the current session did not write
the reviewed code; the change is small and cohesive (for example ≤10 files or
≤400 lines); and routing finds no critical risk. Then the controller performs
General and stops, with no subagent. If any gate fails, dispatch an independent
primary reviewer.

After a verdict, the same HEAD does not receive another independent review unless
the user explicitly requests one. That request is Second Opinion: one reviewer
scoped to critical invariants, blind spots and untested assumptions on the most
sensitive files. Do not run a broad General pass.

Default is one primary reviewer first; load only its prompt:

| Role                                             | Scope                                                                     |
| ------------------------------------------------ | ------------------------------------------------------------------------- |
| [General](reviewers/general-reviewer.md)         | Requirements, correctness, regression tests; BRIEF for mechanical changes |
| [Design](reviewers/design-reviewer.md)           | Structural refactors, boundaries, canonical patterns                      |
| [Risk](reviewers/risk-reviewer.md)               | Trust boundaries, concurrency, partial failure, material scale effects    |
| [Adversarial](reviewers/adversarial-reviewer.md) | Independent final challenge only                                          |

Each primary checks local correctness, including basic security and concurrency.
Add Risk only when that primary reviewer, or Direct Mode, names a concrete
specialist risk. Do not dispatch General and Risk in parallel at routing. A large
diff, spare capacity, or the mere presence of auth or async in the diff does not
open Risk. Combine overlapping concerns in one agent. Add another primary only
for a distinct material question the first cannot credibly cover; state the
question and divide scope. Split Risk only for substantial independent
investigations, never merely because security and reliability both apply.
More than two agents requires concrete independent coverage reasons. Zero
findings, a large diff, a broad refactor or available capacity never justify
another reviewer.

## Resolve models and dispatch

Resolve the two profiles using [model policy](references/model-policy.md).
Direct Mode and Second Opinion skip the first-wave start of a broad independent
review as specified in [modes](references/modes.md). Otherwise, before dispatch,
send the [start message](references/start-message.md), then use the
[task envelope](references/task-envelope.md) for every initial/replacement task.
The envelope already includes `--stat` and key paths. Preserve its execution
boundaries in continuations; repeat them for fresh tasks.
Run independent first-wave agents concurrently when supported, without each
other's reports or implementation conclusions.

The controller also uses explicit working directories. Grouped read-only Git
commands are allowed; Git mutation stays forbidden. Never bypass denials. Never
edit subagent-owned worktrees or fix code during review. Route findings to the
owner; separately authorized fixes require explicit writer handoff after the
previous writer stops. Reviewers remain read-only.

Escalate fast to strong only for a concrete unresolved reasoning problem or newly
discovered critical risk. Transfer facts and completed validation; label it a
continuation, not independent corroboration. Zero findings never triggers
escalation. Missing evidence requires inspection or disclosure, not a
stronger-model guess.

On `429` or capacity failure, suspend new dispatches temporarily; verify whether
the agent was already created or produced effects before re-dispatching, and
resume from the same agent's checkpoint when possible. A retry after failure is a
continuation, not independent corroboration; do not auto-escalate the model or
repeat completed investigation.

## Independent final coverage

Adversarial (`strong`, `FINAL_PASS`) is mandatory only for plausible serious
authorization bypass, tenant leakage, incorrect money movement, irreversible data
loss or destructive external effects. Judge changed behavior and impact, not
filenames or auth/async keywords. Otherwise add Adversarial only for a concrete
unresolved critical question (such as an integration risk, conflicting reports or
an evidenced shared assumption) and state the question.

First provide requirements, code, facts and the critical question, withholding
earlier findings. Obtain its independent response. When only one primary reviewer
ran, the controller reconciles the findings and does not pay a second Adversarial
turn. If more than one primary ran, send deduplicated reports to the same
Adversarial agent to reconcile. If continuation is unavailable, reconcile yourself
and disclose it. Stop there; do not recursively add reviewers or request a
repository-wide audit.

Without isolated agents, review sequentially and disclose lost independence.
Use INCOMPLETE when mandatory independent coverage cannot be obtained. Direct
Mode is not mandatory independent coverage: disclose that the controller reviewed
without a subagent.

## Synthesize and stop

Deduplicate by root cause. Keep only reachable material defects introduced by the
change or violations of explicit requirements; reject speculation and
preferences. Validate disputed findings with targeted checks where practical;
share executed results to avoid repeated suites. Distinguish runtime evidence
from static reasoning.

Severity: BLOCKER = fundamental requirement/security/data failure; HIGH =
substantial incorrect behavior or operational harm; MEDIUM = meaningful bounded
impact; LOW = concrete minor defect.

A reviewer may note LOW if it appears on the inspected path. Do not spend extra
turns hunting LOW. The default report omits LOW; include LOW only when the user
explicitly asks.

`CHANGES REQUIRED` only when a BLOCKER or HIGH exists on the changed behavior.
MEDIUM and LOW, when requested or present, go to an issue or backlog and do not
reopen review of the same HEAD.

Return a concise verdict (NO MATERIAL ISSUES FOUND / CHANGES REQUIRED /
INCOMPLETE), reviewer/model strategy (requested vs confirmed), one short summary
line (initial agents, continuations/resumes, Direct Mode or Second Opinion if
used, and whether Adversarial ran and why), findings with severity, location,
scenario, impact, evidence and smallest correction, actual validation and
material limitations. Include requirement coverage only when useful. Do not
count votes or claim zero findings proves correctness.
