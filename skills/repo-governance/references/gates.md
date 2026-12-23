# Gates

Add a gate only when the profile and the artifact both call for it. Do not add
tools above the chosen profile unless the owner explicitly asks.

## By profile

| Gate                                                                                                                          | `L0`                                      | `L1`                                                            | `L2`                     |
| ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- | --------------------------------------------------------------- | ------------------------ |
| lint + typecheck + focused tests (`check:fast`); Firmware `check:fast` is the build or the focused check the repo already has | yes                                       | yes                                                             | yes                      |
| lint + typecheck + tests + build when those commands exist (`check:ci`)                                                       | optional; firmware `L0` may be build only | yes                                                             | yes                      |
| gitleaks                                                                                                                      | hooks                                     | hooks                                                           | hooks + CI secret scan   |
| integration / contract tests                                                                                                  | no                                        | no                                                              | `check:ci`               |
| E2E, Storybook browser, strict coverage, CSpell, cross-platform pack                                                          | no                                        | `check:release` only if the owner asks or the artifact needs it | `main` / release         |
| visual capture / Storybook                                                                                                    | no                                        | only if the profile asks                                        | only if the profile asks |

Default anti-overengineering: do not configure CSpell, Storybook tests,
blocking coverage, or E2E on pre-push for `L0`/`L1` without an explicit owner
request.

## Product gates

- Web/desktop UI: visual capture / Storybook only when the profile asks
- CAD: local toolchain check; CI may run only what the runner can execute
- Firmware: automatic proof is the build. Flash enters the local DoD only when
  the owner confirms hardware; otherwise declare it as a manual step
- Backend/API: contract tests in `check:ci` on `L2`

## CI subset

Aliases exist on the local machine. When the runner lacks the toolchain,
`AGENTS.md` declares the local DoD and the CI subset. The workflow calls only
what the runner can execute.

## Audit checklist

List every gate above the confirmed profile: extra scripts, hook commands, CI
jobs, and DoD lines. Propose removals. Do not delete until the owner authorizes
that list.
