# Dispatch envelope

Send one selected role prompt plus this self-contained envelope. Reference large
code/rules by accessible paths; include only facts relevant to the assigned question.
Include the current `git diff --stat` and the key paths in the envelope.

```text
TARGET / BASE / HEAD / UNCOMMITTED SCOPE:
WORKSPACE: <absolute path>
DIFF STAT: <git diff --stat for the assigned range>
KEY PATHS: <changed entry points, contracts and sensitive files>
ROLE / MODE: <General BRIEF|STANDARD, Design, Risk, Adversarial FINAL_PASS, or Second Opinion>
PROFILE / REQUESTED MODEL / EFFORT:
QUESTION / SCOPE: <invariant, reason, paths; inspect surrounding code as needed>
CONTEXT: <requirements or none explicit, entry points/contracts, rule/reference paths>
VALIDATION DONE: <actual commands/results and limitations>
ROLE PROMPT: <selected prompt>

BOUNDARIES:
- Read-only: no file or Git mutations. Use only exposed, authorized tools; no
  controller-only planning/lifecycle tools (e.g. update_plan, wrap_up).
  Return progress and final results as ordinary messages.
- Set the assigned working directory per command using supported tool controls;
  verify effective directory/repository. Directory changes do not persist.
- Grouped read-only Git commands are allowed (diff, log, show, stat). Do not
  mutate Git. No wrappers or git -C overrides.
- Do not bypass denials, evade guards or seek broader privileges; report blockers.
- Do not repeat expensive validation without a concrete reason or claim unrun checks.

RETURN:
Material findings: severity, file:line, reachable scenario, problem/impact,
evidence and smallest correction. Exclude unrelated pre-existing defects and style.
Report BLOCKER, HIGH and actionable MEDIUM. A LOW found on the inspected path may
be noted; do not hunt LOW. Omit LOW from the default return unless the request
asks for LOW. If none, say so in one sentence. Include actual validation;
limitations only when material to the conclusion. For FINAL_PASS first return
independent assumptions; prior reports arrive only afterward when reconciliation
is assigned to this agent.
```

`PROFILE / REQUESTED MODEL / EFFORT` captures the requested configuration at dispatch;
record `CONFIRMED MODEL / EFFORT` only after dispatch in the final report from actual
execution metadata.

## Native delegation

When the harness exposes native agent definitions (e.g. a `spawn_subagent` tool with
`agent`, `task`, `context`, `readonly`, `isolation` and `background`), map this envelope
onto those fields, use the native code-reviewer definition when it exists, set
`readonly: true` so the read-only boundary is enforced by tool scope plus text, and use
the model configured in that native definition as the repository mapping without extra
per-run approval.
