---
name: watch-ci
description: Use when asked to watch, monitor, follow or wait for the CI, checks, jobs, Actions or pipeline of a pull request ("monitora o CI", "acompanha os checks do PR", "espera o PR ficar verde", "me avisa se algum job falhar"), or when another skill reaches a step that waits for PR CI. Do not use just because a PR was opened, for local test runs, or to read an already finished run's log.
---

# Watch CI

Wait for a pull request's checks without polling. One background watcher waits
for you; the turn ends; a wake event brings you back with every failure. Hand
polling of shell output, `sleep` loops and repeated `gh pr checks` calls burn
context and model calls while nothing changes.

## Rules

- **Native monitoring first.** If the harness provides native PR/CI monitoring
  (a tool or system instruction that watches a PR and wakes you on CI events),
  use it and follow its rules instead of Protocol steps 1–3; never run the
  script beside it. Triage and Report still apply to what it delivers. It is
  native only if CI results reach you as events without you running anything;
  a tool that only toggles settings (auto-fix, auto-merge, archive) is not a
  monitor and is no reason to skip the script.
- **Subagents do not arm watchers.** If your run ends by handing back to a
  caller (subagent, delegated task), the wake event would reach nobody: take
  the step 1 snapshot, return its result with the pinned SHA and pending
  checks, and let the caller arm the watcher.
- Watch only CI the user asked you to follow, or CI of a PR a skill the user
  invoked has just published. Watching never authorizes a push, rerun, merge or
  comment by itself.
- One live watcher per PR. If this session already armed one for this PR and
  it has not reported yet, do not arm another: say it is still waiting. A new
  push makes the old watcher exit with `head-changed`; then arm a new one.
- Never inspect the watcher's output while it runs. The wake event carries the
  result; reading earlier is polling.
- Use [`scripts/watch-pr-checks.sh`](scripts/watch-pr-checks.sh) instead of
  writing a loop. Run it with `--help` for options and output format.

## Protocol

1. **Snapshot once.** Run the script in the foreground with the PR number or
   URL and `--timeout 0`. Exit `0` or `1`: CI already finished, go to step 4.
   Exit `3`: report the cause and do not arm a watcher. Exit `2`: keep any
   `FAIL` lines for the report and continue; with no `PENDING` lines the
   checks of a fresh head have not registered yet, and the watcher's startup
   window decides whether any appear.
2. **Arm one watcher.** Start the script in the background with the same PR,
   `--expected-sha <SHA from step 1>`, and the harness's notify-on-exit option.
   The expected SHA prevents a push between snapshot and watcher from silently
   switching the watched head. Add `--fail-fast` only when the user
   wants to hear about the first failure before the rest finish, or a single
   failure already settles the next action. How to do this in each harness:
   [`harness-mapping.md`](harness-mapping.md).
3. **End the turn** with `aguardando CI` / `waiting for CI`: PR, pinned SHA,
   failures already seen, pending checks. Without notify-on-exit, say the result will not arrive by
   itself and stop; do not promise to come back.
4. **On wake, act on the exit code:**

| Exit | Result                | Next action                                                                                                                                       |
| ---- | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0    | `pass`                | Report green with the SHA.                                                                                                                        |
| 1    | `fail`                | Triage every `FAILED` line (below).                                                                                                               |
| 2    | `timeout`             | Triage every `FAILED` line already seen, report what is still `PENDING` as partial (never as a final verdict), and re-arm only if the user wants. |
| 3    | `no-checks` / `error` | Report the cause; do not loop on it.                                                                                                              |
| 4    | `head-changed`        | New push: never report the old SHA's checks; restart at step 1.                                                                                   |

## Triage of a failure

Read the `FAIL` log tail first; open the full job log (`gh api
repos/<owner>/<repo>/actions/jobs/<id>/logs`, which works before the rest of
the run ends) only when the tail does not show the cause. Classify each
failure before acting:

- **Caused by this PR** — fix it when the user's request covers fixing, run the
  failing check locally, push once for all fixes, then step 1 again.
- **Infrastructure or flaky** (runner lost, network, rate limit, unrelated
  timeout) — at most one `gh run rerun <run-id> --failed`, and only when the
  request covers acting on the PR. A second failure is reported, not rerun.
- **Already failing on the base branch** — check the base branch's latest run
  of that workflow; report it as pre-existing and do not fix it in this PR.

## Red flags

| Thought                                      | Reality                                                 |
| -------------------------------------------- | ------------------------------------------------------- |
| "I'll just check the output once more."      | That is polling. Wait for the wake event.               |
| "A quick `sleep 60` loop is simpler."        | It holds the turn and repeats calls for no news.        |
| "Rerun it, it is probably flaky."            | Classify first; one rerun at most, never for PR bugs.   |
| "Fix the first failure and push right away." | Wait for all failures (unless fail-fast) and push once. |
| "The checks passed."                         | Only if `RESULT pass` was for the PR's current SHA.     |

## Report

```text
CI: <pass | fail | timeout | no checks | error> on <short SHA> (<PR URL>)
Failures: <name>: <cause in one line> [<this PR | flaky/infra | pre-existing>] <link>
Pending: <names, or none>
Action: <what you did or the decision needed from the user>
CI wait: <~minutes>
```
