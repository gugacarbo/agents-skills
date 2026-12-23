# Generic stack

Use this when the stack is unknown or outside the v1 catalog. Do not invent a
tool the repository does not already have or that the owner did not approve.

## Detect

Inspect the Git root and package manifests. Record the real commands that
already exist for lint, typecheck, test, and build.

## Aliases

If a native manifest already has a scripts section, add `check:*` there.
Otherwise create a root `Makefile` whose targets call the real commands.

`check:fast` runs the focused local loop using existing tools only.
`check:ci` runs the full validation the repo can actually execute.
`check:release` follows the profile: no-op on `L0`, heavy checks on `L1`/`L2`.

## DoD

Document only aliases that resolve to real commands. If a needed tool is
missing, put it in the plan and wait for authorization before installing it.
