# Harness Delegation Mapping

Read this file only when the harness exposes native agent definitions or
structured delegation fields. Harness-specific tool names belong in
`references/*-<harness>.md`.

## Role and field mapping

When native fields exist in the dispatch tool, map orchestration concepts onto
them instead of flattening everything into a free-form prompt:

- **Native agent definitions:** map roles to matching native agent definitions
  only when those definitions actually exist in the harness (for example,
  `implement` / fixers -> `implementador`, `task review` / `final review` ->
  `revisor-codigo`, architecture questions -> `arquiteto`). Never reference an
  agent definition that is not present in the current harness.
- **Structured brief (`task` / `context`):** pass the objective, acceptance
  criteria, constraints, and workspace in `task`, and keep minimal unit/review
  inputs in `context` rather than stuffing the full parent conversation into a
  single prompt string.
- **Read-only reviewers (`readonly: true`):** set `readonly: true` (or the
  narrowest read-only tool scope) on every unit review, final review, and
  scoped re-review.
- **Parallel isolation (`isolation`):** set the tool's `isolation` parameter for
  parallel-wave units when available; keep sequential units on the shared
  integration workspace and integrate wave outputs in plan order.
- **Long runs (`background`):** enable `background` for long-running units or
  reviews when supported so the controller waits on completion events instead of
  polling.

## Defense in depth, without fake controls

- Express write, Git, and subagent prohibitions as **both** tool restrictions
  (`readonly` / restricted tool scope) **and** the textual execution-boundary
  block from [`implementer-prompt.md`](implementer-prompt.md) or
  [`generic-reviewer-prompt.md`](generic-reviewer-prompt.md) — never text
  alone when the tool supports enforcement.
- Do not claim or rely on controls that the dispatch tool lacks. If a field
  (`readonly`, `isolation`, `background`, fresh-context, or effort) is missing or
  ignored by the tool, omit it, keep the textual boundary, and disclose any
  missing context or workspace isolation in the run state/summary.

## Native model defaults and confirmation

A concrete model (and effort, if defined) configured inside a native agent
definition counts as a user-configured default under `SKILL.md` `## Models` item
2 and needs no new per-run approval; `auto`, `inherit`, or omitted values still
never count. Record the requested model/effort for each dispatch and claim it
was applied only when dispatch metadata confirms it; otherwise report it as
requested/unconfirmed.
