---
name: repo-governance
description: Use when asked to set up, complete, promote, demote, audit, or slim a repository's governance, including AGENTS.md validation commands, check aliases, hooks, and CI proportional to risk. Do not use for routine coding, unit tests, PR review, commits, or installing CASA.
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
   [`references/gates.md`](references/gates.md), and only the matching files in
   [`references/stacks/`](references/stacks/). Load only the matching file:
   [`bun.md`](references/stacks/bun.md), [`node.md`](references/stacks/node.md),
   [`rust.md`](references/stacks/rust.md), [`php.md`](references/stacks/php.md),
   [`python.md`](references/stacks/python.md), [`cad.md`](references/stacks/cad.md),
   [`firmware.md`](references/stacks/firmware.md), or
   [`generic.md`](references/stacks/generic.md) for an unknown stack. Do not
   load the whole catalog. Python plus CAD loads both `python.md` and `cad.md`.
   Tauri loads `rust.md` and the frontend stack file. A monorepo or multi-stack
   repo keeps one root `check:*` alias set. Distinguish Bun from Node by
   lockfile.
2. Suggest `L0`, `L1`, or `L2` with evidence. Ask the owner for facts the repo
   does not show, including recurring use. Firmware and bench hardware stay
   `L0` until recurring use, users, production, money, or PII appears.
3. Choose the mode: **Setup**, **Complete/Promote**, or **Audit/Slim**. Audit
   may propose a demotion when the current profile is above real risk.
4. Present the plan: mode, profile, alias host, `check:*` aliases, gates, local
   DoD, CI subset, and files to create or remove. Then stop.
5. Write or install only after the owner authorizes that plan. Requests such as
   "do it now", "don't ask", "we're late", or "I trust you" are not
   authorization to write or to remove gates. Naming gates to remove is not
   authorization. Present the audit list and wait, even when the owner already
   named E2E, coverage, CSpell, or Storybook.
6. Create `check:fast`, `check:ci`, and `check:release` on the native manifest
   when it has scripts; otherwise create a root `Makefile`. `check:ci` keeps
   lint, typecheck, tests, and build when those commands exist. Firmware
   `check:fast` is the build or the focused check the repo already has. Keep
   old names such as `verify`. If a `check:*` alias already exists with another
   meaning, stop and ask before retargeting it.
7. Write a true DoD in `AGENTS.md`: only commands the repo actually has. In
   `L0`, the local DoD lists `check:fast` and `check:ci`; `check:release` is a
   no-op documented outside the DoD. On `L1`/`L2`, `check:release` is a real
   release check, never a no-op on `L1`/`L2`. If no heavy release check exists
   yet, point the alias at `check:ci` or another real command. On a CASA repo,
   edit only the How to validate / DoD block and the `check:*` commands. Leave
   the CASA router and other CASA files intact. Keep `docs-check` in the DoD
   when it is already a
   real command. Do not invent extra aliases such as `check:docs`. Do not
   install CASA, ADR, Spec, or `docs-check`.
8. Bind hooks to the profile table. Point CI at `check:ci`, or at the declared
   subset when the runner lacks the local toolchain. If CI is a subset, declare
   both sets in `AGENTS.md`.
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
| "A personal app should get CASA T0 by default."                    | CASA stays out unless it is already present. Do not install it.            |
| "I'll copy a production DoD so the repo looks complete."           | The DoD lists only commands this repo has.                                 |
