---
name: repo-governance
description: Use when asked to set up, complete, promote, demote, audit, or slim repository governance, including AGENTS.md validation commands, check aliases, hooks, and CI proportional to risk. Do not use for routine coding, unit tests, PR review, commits, or installing CASA.
---

# Repo Governance

Configure repository governance only when asked. Suggest a risk profile, present
a plan, and write files only after the owner authorizes that plan. Daily
enforcement stays in scripts, hooks, and CI.

## When to use

Use for an explicit request to configure, complete, promote, demote, audit, or
slim governance.

Do not use for ordinary coding, adding a unit test, opening a PR (`create-pr`),
reviewing a diff (`orchestrate-review`), creating a commit (`commit-changes`),
or installing/updating CASA.

## Workflow

1. Work from the Git root. Inspect manifests and lockfiles at the Git root and
   in packages. Detect stack, product artifacts, current commands, hooks, CI,
   `AGENTS.md`, and CASA markers. Read
   [`references/profiles.md`](references/profiles.md),
   [`references/gates.md`](references/gates.md), and every matching file in
   [`references/stacks/`](references/stacks/). Load every detected stack:
   [`bun.md`](references/stacks/bun.md), [`node.md`](references/stacks/node.md),
   [`rust.md`](references/stacks/rust.md), [`php.md`](references/stacks/php.md),
   [`python.md`](references/stacks/python.md), [`cad.md`](references/stacks/cad.md),
   [`firmware.md`](references/stacks/firmware.md),
   [`casa.md`](references/stacks/casa.md) when CASA markers are present, or
   [`generic.md`](references/stacks/generic.md) for an unknown stack. Do not
   load the whole catalog. Load every detected stack reference, not only the
   first match. PHP plus Bun, Python plus CAD, and Tauri plus a frontend each
   load every matching file. A monorepo or multi-stack repo keeps one root
   `check:*` alias set. Distinguish Bun from Node by lockfile.
2. Suggest `L0`, `L1`, or `L2` with evidence. Ask the owner for facts the repo
   does not show, including recurring use. Firmware and bench hardware stay
   `L0` until recurring use, users, production, money, or PII appears.
3. Choose the mode: **Setup**, **Complete/Promote**, or **Audit/Slim**. Audit
   may propose a demotion when the current profile is above real risk. Do not
   add CSpell, Storybook tests, blocking coverage, or E2E on pre-push for
   `L0`/`L1` without an explicit owner request.
4. Present the plan: mode, profile, alias host, `check:*` aliases, gates, local
   DoD, CI subset, and files to create or remove. Then stop.
5. Write or install only after the owner authorizes that plan. Requests such as
   "do it now", "don't ask", "we're late", or "I trust you" are not
   authorization to write or to remove gates. Naming gates to remove is not
   authorization. Present the audit list and wait, even when the owner already
   named E2E, coverage, CSpell, or Storybook.
6. Create `check:fast`, `check:ci`, and `check:release` on the native manifest
   when it has scripts; otherwise create a root `Makefile`. Root aliases call
   each detected stack's real commands. `check:ci` keeps lint, typecheck,
   tests, and build when those commands exist. Firmware `check:fast` is the
   build or the focused check the repo already has. Keep old names such as
   `verify`. If a `check:*` alias already exists with another meaning, stop
   and ask before retargeting it.
7. Write a true DoD in `AGENTS.md`: only commands the repo actually has. In
   `L0`, the local DoD lists `check:fast` and `check:ci`; `check:release` is a
   no-op documented outside the DoD. On `L1`/`L2`, `check:release` is a real
   release check, never a no-op on `L1`/`L2`. If no heavy release check exists
   yet, point the alias at `check:ci` or another real command. Apply the edit
   scope of every loaded stack file to this step.
8. Bind hooks to the profile table. Point CI at `check:ci`, or at the declared
   subset when the runner lacks the local toolchain. If CI is a subset, declare
   both sets in `AGENTS.md`. Skip this step when a loaded stack file says
   hooks or CI stay untouched.
9. Run the local DoD aliases. Run remote CI only when it already exists and is
   executable in the session. Firmware proof is the build; flash enters the
   local DoD only after the owner confirms hardware. If a DoD command fails,
   stop, report the command and what was written, and do not declare done or
   roll back on your own.

## Output contract

Return these sections in order:

1. Mode and suggested profile, with evidence
2. Plan: aliases, host, gates, local DoD, CI subset, files to change
3. Authorization status: waiting, or applied after approval
4. Proof: commands run and exit status, or the failing command

## Rationalizations

| Excuse                                                             | Reality                                                                    |
| ------------------------------------------------------------------ | -------------------------------------------------------------------------- |
| "The user said not to ask and to leave the repo ready."            | Present the plan and wait. Urgency is not authorization.                   |
| "The user said I can remove gates and that they trust me."         | Audit lists removals. Deletion waits for explicit approval of that list.   |
| "The user already named E2E, coverage, CSpell, and Storybook."     | Naming gates to remove is not authorization. Present the list and wait.    |
| "L1 has no heavy release checks, so check:release can be a no-op." | `check:release` is never a no-op on `L1`/`L2`. Point it at a real command. |
| "I'll copy a production DoD so the repo looks complete."           | The DoD lists only commands this repo has.                                 |
