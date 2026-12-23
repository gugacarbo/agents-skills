# Profiles

Read this after detecting the repository. Profiles are independent of stack.

## Table

| Dimension       | `L0` lab / prototype / hardware                                                                                | `L1` personal app / solo tool          | `L2` production / real users / team                                      |
| --------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------- | ------------------------------------------------------------------------ |
| `check:fast`    | lint + typecheck + focused tests; Firmware `check:fast` is the build or the focused check the repo already has | same                                   | same                                                                     |
| `check:ci`      | lint + typecheck + tests when those commands exist; firmware may be build only while the profile stays `L0`    | lint + typecheck + tests + build       | lint + typecheck + tests + integration + build + secret scan + contracts |
| `check:release` | no-op alias, outside the DoD                                                                                   | release-only heavy checks              | `main` / release heavy checks                                            |
| Docs            | minimal `AGENTS.md` (~30 lines, guidance)                                                                      | lean `AGENTS.md` (~80 lines, guidance) | `AGENTS.md` with a true DoD                                              |
| Hooks           | `.gitignore` + gitleaks                                                                                        | light: gitleaks + fast format/lint     | light on commit + `check:fast` on pre-push                               |

`L0` is lighter on CI, docs, and hooks. Line caps are guidance, not a done
gate.

`check:fast` target is 20-30s. If it runs longer, report the measured time and
propose moving slow checks to `check:ci` or `check:release`. Setup can still
close.

## Suggesting a profile

Use observable evidence: recurring use, real users, production, money,
PII/secrets. If recurring use is not visible, ask the owner.

Firmware and bench hardware stay `L0` until one of those risks appears.

The owner confirms the profile in the plan.

## Promotion and demotion

Only with owner authorization:

- `L0` → `L1` when the repo becomes a tool in recurring use
- `L1` → `L2` when there are real users, production, money, or PII
- Audit may propose `L2` → `L1` or `L1` → `L0` when the profile is above real risk

## Modes

- **Setup:** new repo or no governance
- **Complete/Promote:** missing aliases, gates, or a higher confirmed profile
- **Audit/Slim:** gates above the profile, or a profile above real risk

## Alias contract

Always create:

1. `check:fast` — lint + typecheck + focused tests. Firmware `check:fast` is the
   build or the focused check the repo already has.
2. `check:ci` — full existing validation before merge / in CI: lint, typecheck,
   tests, and build when those commands exist. Do not drop lint or typecheck
   just because a `build` script is missing.
3. `check:release` — heavy checks on `L1`/`L2`; no-op that exits 0 on `L0`.
   On `L1`/`L2`, `check:release` is never a no-op. If the repo has no heavy
   checks yet, point the alias at `check:ci` or another real command the owner
   approves.

Host: native manifest with scripts (`package.json`, `composer.json`,
`pyproject.toml` with scripts, existing `justfile`). If none, create a root
`Makefile`.

If `check:fast`, `check:ci`, or `check:release` already exists with another
meaning, stop and ask before retargeting.

## True DoD

The How to validate block lists only commands the repository has, through the
local DoD aliases. Do not copy another project's DoD. Do not list example
commands the repo lacks.

`L0` local DoD: `check:fast` and `check:ci`. Document the `check:release` no-op
outside the DoD.

`L1`/`L2`: document `check:release` as a release check.
