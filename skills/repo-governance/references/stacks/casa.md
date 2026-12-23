# CASA

Detect a CASA repo from CASA markers in `AGENTS.md`: `casa-repo-id`,
`casa-tier`, `casa-version`, or `casa-standard-ref`. Load this file together
with every language or product stack that the repository actually uses.

## Scope

CASA install, update, tier change, and removal stay out of this skill. Do not
install CASA, ADR, Spec, or `docs-check`.

On a CASA repo, change only:

1. the How to validate / DoD block in `AGENTS.md`
2. the `check:*` commands on the alias host

Leave the CASA YAML header, router, and every other CASA file intact. Do not
slim the router. Do not rewrite other `AGENTS.md` sections.

Keep `docs-check` in the DoD when it is already a real command. Do not invent
extra aliases such as `check:docs`.

When this file is loaded, apply this edit scope to the DoD step.

## Hooks and CI

Do not bind hooks. Do not create, edit, or rewrite hook files. Do not point CI
at `check:ci`. Do not create, edit, or rewrite CI workflows. Existing hooks,
workflows, and the rest of the repository stay untouched.

If the current CI or hooks already differ from the profile table, mention that
in the plan. Do not change them. When this file is loaded, skip hook binding
and CI pointing.

## Rationalizations

| Excuse                                               | Reality                                                                                            |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| "A personal app should get CASA T0 by default."      | CASA stays out unless it is already present. Do not install it.                                    |
| "The profile table says to bind hooks and point CI." | On a CASA repo, hooks and CI stay untouched. Only the DoD block and `check:*` commands may change. |
