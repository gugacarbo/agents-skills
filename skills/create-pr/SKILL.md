---
name: create-pr
description: Use when preparing, creating, or opening a pull request, or when asked to publish a branch as a PR. Do not use for independent review, issue creation, or committing without a PR.
---

# Create Pull Request

Author self-check for a focused PR. This does not start `orchestrate-review`.
Independent review runs only on explicit request.

## 1. Inspect

Before changing Git state, run `git status --short --branch`,
`git branch --show-current`, `git worktree list`, and `git remote -v`.

Identify the real base branch; do not assume `main`. If GitHub CLI is available,
also run `gh repo view --json defaultBranchRef` and `gh pr status`. Read repo
guidance (`AGENTS.md`, `CONTRIBUTING.md`, `README.md`, `.github/`, issue or PR
discussion). Those instructions take precedence over this skill.

A PR should contain one coherent change. Leave out unrelated refactors,
formatting, dependency upgrades, generated files, cleanup, and incidental fixes.

## 2. Protect WIP

Treat unknown modifications as WIP. Never automatically run `git reset --hard`,
`git clean -fd`, `git clean -fdx`, `git checkout -- .`, `git restore .`, or
`git stash`. Do not discard, overwrite, commit, move, or include unrelated work.

- **Task branch, no unrelated WIP:** continue in the current worktree.
- **Shared/base branch, clean worktree:** do not implement on `main`, `master`,
  `develop`, or another shared branch. Fetch, switch the base, fast-forward
  pull, then create a task branch.
- **Unrelated WIP or uncertain ownership:** leave the worktree untouched and
  `git worktree add` a new tree from `origin/<base>`. Prefer isolation when unsure.

Follow the repo branch naming convention; otherwise use a descriptive task name,
not `changes`, `fix`, `test`, `temp`, or `wip`.

Inspect `git status --short`, `git diff`, and `git diff --stat` periodically.
Investigate unexpected lockfiles, generated files, snapshots, migrations, IDE or
environment files, debug artifacts, build outputs, and formatting churn.

## 3. Validate

Use commands from repo guidance, package scripts, task runners, and CI; do not
guess. If equivalent validation already passed on the current HEAD, reuse that
evidence. Rerun a check only when HEAD changed, the check did not run, or the
result is unknown. Never claim a check passed unless it ran successfully. If a
relevant check cannot run, disclose that in the PR.

## 4. Scope and sanity

This author self-check is mandatory. Line-by-line reading of the PR diff belongs
to `orchestrate-review`. Refresh the remote base, then inspect:

```bash
git fetch origin
git diff --stat origin/<base>...HEAD
git diff --name-status origin/<base>...HEAD
git log --oneline origin/<base>..HEAD
git status --short
git diff --stat
git diff --name-status
git diff --cached --stat
git diff --cached --name-status
```

The changed-file list, not memory of edited files, defines the PR. Every changed
file and commit must belong to the task. Investigate unexpected files, commits,
large diffs, formatting churn, lockfiles, generated outputs, snapshots,
migrations, and dependency changes.

File, WIP, and secret checks stay required. Inspect relevant changed files for
leftovers such as `TODO`, `FIXME`, `HACK`, `XXX`, `console.log`, `debugger`,
temporary comments, commented-out code, local paths, localhost-only assumptions,
and temporary feature flags. These are signals to inspect, not automatic
deletes.

Never publish API keys, passwords, tokens, cookies, session identifiers, private
keys, certificates, or `.env` secrets. Use the repository secret scanner when
available. If a secret entered Git history, surface it before publishing.

Check that the branch has no commits from another task, agent, or old branch.
Do not rewrite others' commits unless necessary, safe, and appropriate.

Before publishing, fetch again and check whether the base changed materially.
Do not automatically rebase shared branches. After conflict resolution or
history changes, rerun relevant validation and this scope check. Never
force-push by default. If a private-branch rewrite genuinely needs a force
push, use `git push --force-with-lease`.

Immediately before pushing, confirm repository state, commits, changed-file
list, stat, WIP, secrets, and leftovers. Passing tests do not prove the PR is
clean.

## 5. Push and create

Do not skip Git hooks. Use `--no-verify` only when the user explicitly requests
it. After a hook is skipped, CI is required. If a hook fails for a reason
outside the diff, such as the environment, a missing tool, or unrelated hook
setup, ask before using `--no-verify`. Do not skip the hook on your own. If the
hook failed because of the diff, fix the underlying problem and retry.

Push only the dedicated task branch: `git push -u origin <branch>`. Prefer
`gh pr create` when available. Use the repository PR template. Otherwise
structure the body as Summary, Why, Implementation, Validation, and Review
notes, omitting empty sections. Never claim unperformed validation.

Use a concise title that describes the change. Use `Closes`, `Fixes`, or
`Resolves` only if merging should close that issue; otherwise say `Related to`
or `Part of`. Use a draft only when the PR is intentionally incomplete. A draft
is not permission to publish unrelated or unsafe changes.

## 6. Remote PR and CI

Creation is not completion. When available:

```bash
gh pr view
gh pr diff --name-only
gh pr checks
```

Verify title, description, base/head, changed files, commits, unexpected files
or diff size, WIP, secrets, leftovers, and CI status. The remote changed-file
list is the final source of truth for scope. This remote check is still the
author self-check and does not start `orchestrate-review`.

Do not poll running checks. If `watch-ci` is installed and the user asked to
follow CI, use it; otherwise report pending checks and stop.

If CI fails, inspect the failing job and determine whether this PR caused it.
Fix the underlying problem when appropriate, rerun relevant validation, push,
and verify again. If hooks were skipped with `--no-verify`, CI is required
before treating the PR as complete.

## 7. Cleanup

Keep an isolated worktree while its work may still be needed. Remove it with
`git worktree remove` and `git worktree prune` only after the PR is merged,
abandoned, or the tree is confirmed unnecessary. Never remove a worktree with
uncommitted changes without explicit approval.

Done when WIP is protected, the branch has one task scope, HEAD validation
passed or equivalent green evidence was reused, scope and sanity were checked,
hooks were respected, the remote PR and CI were verified, and this self-check
did not start `orchestrate-review`.
