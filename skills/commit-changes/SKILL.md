---
name: commit-changes
description: Use when the user explicitly asks to create Git commits. Do not use for history inspection, rebases, conflict resolution, or non-Git uses of commit.
compatibility: Requires git CLI and bash tool
---

# Commit Changes

Create reviewable commits without absorbing, rewriting, or discarding unrelated
user work.

## Contract

- An explicit commit request authorizes the commit. Show the plan, then execute
  unless a stop condition applies.
- Inspect before staging. Preserve changes outside the resolved scope.
- Group by logical concern; keep implementation with its tests.
- Stage named files, not broad globs. Use `git add .` only when the user clearly
  requested the entire worktree and every changed file belongs in the plan.
- Never discard, reset, revert, or overwrite user changes to simplify a commit.

## 1. Resolve scope

Apply the first matching rule:

1. Named paths: use only those paths.
2. Explicit whole-worktree wording such as `all`, `--all`, `everything`,
   `todos`, `tudo`, or `worktree inteira`: consider every changed file.
3. A recent implementation or fix in the conversation: use only related files.
4. No usable scope: consider the whole worktree.

Casual phrases such as “all tests pass” or “está tudo certo, commit” do not
select the whole worktree. If a named path is missing or unchanged, stop and
report it. Do not expand the scope to find something else to commit.

## 2. Inspect repository state

Run `git status --short`, `git diff --stat HEAD`, and scoped `git diff HEAD` and
`git diff --cached`. List all changed files first when scope came from the
conversation, then inspect only plausible candidates.

Stop without changing the index when merge conflicts or a merge, rebase, or
cherry-pick is in progress; the resolved scope has no changes; or staged files
do not match the planned group.

Index gate: let `S` be staged paths and `G` the planned group. If `S - G` is not
empty, report the conflict and stop; run neither `git add` nor `git commit`.
Preserve the index and ask how the user wants to proceed.

## 3. Form commit groups

Keep implementation with its tests, a fix with the refactor it requires, and
inseparable usage documentation. Split unrelated features, docs-only work,
styling, or behavior-neutral refactors at clean file boundaries.

Do not choose semantic hunks. When unrelated concerns share a file, stop even if
the user asks you to decide. Offer user-driven `git add -p` or one honest
combined commit.

## 4. Keep AGENTS.md useful

Read the nearest `AGENTS.md`. Update it with the related commit only when the
diff changes durable agent guidance, such as commands, environment variables,
workflows, important modules, routes, or generated-code locations. Preserve its
structure and markers. If nothing durable changed, record `AGENTS: none`.

## 5. Write messages

Use `<type>(<scope>): <imperative subject>`.

| Type       | Meaning                                           |
| ---------- | ------------------------------------------------- |
| `feat`     | new behavior                                      |
| `fix`      | bug fix                                           |
| `refactor` | structure without behavior change                 |
| `docs`     | documentation only                                |
| `test`     | tests without product-code changes                |
| `style`    | formatting or visual styling without logic change |
| `chore`    | maintenance, configuration, or dependencies       |
| `perf`     | measurable performance improvement                |
| `build`    | build, CI, release, or packaging                  |

Use a scope such as `auth`, `api`, `ui`, `deps`, or `ci` only when it adds
clarity. Keep the subject short, imperative, and without a trailing period.
Add a body only to explain a material reason or constraint.

## 6. Plan, execute, verify

Present each group before writing: files, Conventional Commit message, and
`AGENTS` paths or none. Pause only for ambiguous grouping, conflicting staging,
semantic partial staging, or a fix that needs an unjustified product choice.

Execute groups one at a time with `git add <paths>`, `git commit`,
`git show --stat --oneline HEAD`, and `git status --short`. Refresh status
before the next group. Respect an existing staged group only when it exactly
matches the plan.

## Failures

If a hook fails, fix deterministic issues such as formatting, import order, or
obvious unused code, run the smallest relevant verification, and retry. Pause
when the fix needs a product, API, or non-obvious refactor decision.

Do not use `--no-verify` unless the user explicitly asks to bypass hooks for
that commit and acknowledges the implications.

If Git identity is missing, stop. Never invent or configure `user.name` or
`user.email`. Request the real values and suggest repository-local
`git config user.name` and `git config user.email`.

## Completion report

Report each commit hash and subject, validations or hook results, and any
changed or staged files intentionally left untouched.
