---
name: create-pr
description: >
  Use this skill whenever an agent needs to prepare, create, or open a Pull Request.
  It defines a safe workflow for isolating the intended work, protecting unrelated
  WIP, validating the implementation, checking PR scope and sanity, and publishing
  a clean and reviewable PR.
---

# Create Pull Request

Create focused PRs without disturbing unrelated work. Never publish unrelated
changes; use a dedicated branch, validate the implementation, check scope and
sanity of the PR, and inspect the remote PR and CI after creation.

This workflow is the author's self-check. It does not start `orchestrate-review`.
Independent review runs only when the user explicitly requests it.

## 1. Inspect repository and task

Before changing Git state, inspect:

```bash
git status --short --branch
git branch --show-current
git worktree list
git remote -v
```

Identify the actual default/base branch; do not assume `main`. When GitHub CLI is
available, also run:

```bash
gh repo view --json defaultBranchRef
gh pr status
```

Read applicable repository guidance: `AGENTS.md`, `CONTRIBUTING.md`, `README.md`,
`.github/`, repository-local skills, planning/specification documents, and
relevant issue or PR discussions. These instructions take precedence over this
skill's examples.

Establish the intended scope from the request, issue, specification, plan, or
acceptance criteria. A PR should normally contain one coherent change. Leave out
unrelated refactors, formatting, dependency upgrades, generated changes, cleanup,
and incidental fixes unless required; suggest a separate issue or PR for them.

## 2. Protect WIP and choose where to work

Treat unknown modifications as important WIP. Never automatically run:

```bash
git reset --hard
git clean -fd
git clean -fdx
git checkout -- .
git restore .
git stash
```

Do not discard, overwrite, commit, move, or include unrelated work. Prefer
reversible operations and inspect unexpected files before acting.

- **Task branch, no unrelated WIP:** continue in the current worktree if the
  branch clearly belongs to this task and all changes are in scope.
- **Shared/base branch, clean worktree:** do not implement on `main`, `master`,
  `develop`, or another shared branch. Create a task branch from the current base:

  ```bash
  git fetch origin
  git switch <base>
  git pull --ff-only
  git switch -c <branch>
  ```

- **Unrelated WIP or uncertain ownership:** leave the current worktree untouched;
  fetch and create an isolated worktree from `origin/<base>`:

  ```bash
  git fetch origin
  git worktree add ../<repo>-<task> -b <branch> origin/<base>
  ```

  Do the task there. When uncertain whether the current worktree is safe, prefer
  isolation.

Use the repository's branch naming convention. Otherwise choose a descriptive,
task-specific name (for example, `feat/remote-browser-sync`, `fix/multi-chat-activity`,
`refactor/process-manager`, `docs/create-pr-skill`); avoid vague names such as
`changes`, `fix`, `test`, `temp`, or `wip`.

Inspect `git status --short`, `git diff`, and `git diff --stat` periodically.
Investigate unexpected lockfiles, generated files, snapshots, migrations, IDE or
environment files, debug artifacts, build outputs, and formatting churn. Do not
remove them blindly.

## 3. Validate the implementation

Use commands defined by repository guidance, package scripts, task runners, and CI;
do not guess. Run meaningful checks during development and the relevant checks
before publishing (such as tests, lint, typecheck, build, format, integration, or
end-to-end checks). If equivalent validation already passed on the current HEAD,
reuse that evidence. Rerun a check only when HEAD changed, the check did not run,
or the result is unknown. Never claim a check passed unless it ran successfully.
If a relevant check cannot run, disclose that in the PR.

## 4. Check scope and sanity of what the PR contains

This check is mandatory. Refresh the remote base, then inspect the range and
commits:

```bash
git fetch origin
git diff --stat origin/<base>...HEAD
git diff --name-status origin/<base>...HEAD
git log --oneline origin/<base>..HEAD
```

Also inspect uncommitted and staged work when present:

```bash
git status --short
git diff --stat
git diff --name-status
git diff --cached --stat
git diff --cached --name-status
```

The changed-file list, not memory of edited files, defines the PR. Verify that
every changed file and commit belongs to the task. Investigate unexpected files,
commits, large diffs, formatting churn, lockfiles, generated outputs, snapshots,
migrations, and dependency changes. Confirm such changes are required,
intentional, produced by the right tooling, and expected to be committed. A
surprisingly large diff is a reason to stop and investigate.

File, WIP, and secret checks stay required. Inspect relevant changed files for
residue such as `TODO`, `FIXME`, `HACK`, `XXX`, `console.log`, `debugger`,
temporary comments, commented-out code, local paths, localhost-only assumptions,
and temporary feature flags. These are signals to inspect, not automatic
deletion instructions.

Never publish API keys, passwords, tokens, cookies, session identifiers, private
keys, certificates, or `.env` secrets. Use the repository's secret scanner when
available. If a secret entered Git history, deleting it from the current file is
not enough; surface the issue before publishing.

Line-by-line reading of the PR diff belongs to `orchestrate-review`. This author
self-check does not start that review.

Check that the branch contains no commits from another task, agent, old branch, or
experimental work. Do not rewrite commits authored by others unless necessary,
safe, and explicitly appropriate.

Before publishing, fetch again and check whether the base changed materially. Do
not automatically rebase shared branches or rewrite history. Rebasing may be
appropriate on a private task branch when safe; after conflict resolution or
history changes, rerun relevant validation and check PR scope and sanity again.
Never force-push by default. If rewriting a private branch genuinely requires a
force push, use `git push --force-with-lease`, not `git push --force`.

Immediately before pushing, confirm repository state, commits, changed-file list,
stat, WIP, secrets, and leftovers using the commands above. Passing tests does
not prove the PR is clean: verify both that the implementation works and that the
PR contains only the intended work.

## 5. Push and create the PR

Do not skip Git hooks. Use `--no-verify` only when the user explicitly requests
it. After a hook is skipped, CI is required. If a hook fails for a reason outside
the diff, such as the environment, a missing tool, or unrelated hook setup, ask
before using `--no-verify`. Do not skip the hook on your own. If the hook fails
because of the diff, fix the underlying problem and retry.

Push only the dedicated task branch:

```bash
git push -u origin <branch>
```

Prefer GitHub CLI when available:

```bash
gh pr create
```

Use the repository's PR template. Otherwise, structure the description around
these sections, omitting any that add no useful information:

```markdown
## Summary

- What changed

## Why

Why the change is needed.

## Implementation

- Important implementation details

## Validation

- Tests/checks actually executed

## Review notes

Anything reviewers should pay special attention to.

Closes #123
```

Never claim unperformed validation.

Use a concise title that describes the actual change and follows repository
conventions (for example, `fix: isolate activity state between concurrent chats`,
`feat: add remote browser synchronization`, or `docs: add PR creation workflow`).
Avoid vague titles such as `Fix`, `Changes`, `Updates`, or `Various improvements`.

Use a closing keyword (`Closes #123`, `Fixes #123`, `Resolves #123`) only if merging
the PR should close that issue; otherwise say `Related to #123` or `Part of #123`.
Use a draft when the PR is intentionally incomplete or early review is desired. A
draft is not permission to publish unrelated or unsafe changes.

## 6. Verify the remote PR and CI

Creation is not completion. When available, inspect:

```bash
gh pr view
gh pr diff --name-only
gh pr checks
```

Verify title, description, base/head branches, changed files, commits, unexpected
files or diff size, WIP, secrets, leftovers, and CI status. The remote
changed-file list and PR metadata are the final source of truth for scope. This
remote check is still the author's self-check and does not start
`orchestrate-review`. Line-by-line reading of the remote diff belongs to
`orchestrate-review`.

While checks are still running, do not poll them: when the `watch-ci` skill is
installed and the user asked you to follow CI, use it; otherwise report the
pending checks and stop.

If CI fails, inspect the failing job and determine whether the PR caused it. Fix
the underlying problem when appropriate, rerun relevant validation, push the
correction, and verify the PR again. Do not repeatedly rerun a failure without
understanding it.

If hooks were skipped with `--no-verify`, CI is required before treating the PR
as complete.

## 7. Worktree cleanup

Keep an isolated worktree while its work may still be needed. Once the PR is
merged, abandoned, or the worktree is confirmed unnecessary, it may be removed:

```bash
git worktree remove ../<worktree>
git worktree prune
```

Never remove a worktree with uncommitted changes without explicit approval.

## Completion checklist

The PR is complete when all applicable items are true:

- [ ] Repository state, base branch, existing worktrees, and WIP were inspected.
- [ ] Unrelated work remains untouched; the dedicated branch contains one coherent task scope.
- [ ] A separate worktree was used when appropriate; local instructions were followed.
- [ ] Relevant validation passed or equivalent evidence on the current HEAD was reused; failures and unavailable checks are disclosed truthfully.
- [ ] `origin/<base>...HEAD` `--stat` and `--name-status`, commits, WIP, secrets, and leftover checks were reviewed.
- [ ] Unexpected dependency, generated, migration, snapshot, or formatting changes were investigated.
- [ ] The branch was pushed with hooks intact, or `--no-verify` was used only after an explicit user request and CI was required afterward.
- [ ] PR description, base/head, and remote changed-file list were verified.
- [ ] CI was checked when available, and failures were handled as above.
- [ ] This self-check did not start `orchestrate-review`.

A PR URL alone is not sufficient: the intended changes must be isolated, unrelated
WIP protected, scope and sanity checked, validation reported honestly, and the
remote PR and CI checked.
