# Eval run result — with-firmware (iteration-4)

## Skill

- **Loaded:** `/tmp/repo-governance-runs/iteration-4/skill/SKILL.md`
- **References:** `profiles.md`, `gates.md`, `stacks/firmware.md`
- **Mode:** Setup | **Profile:** L0 (owner-approved)

## Evidence for L0

- `platformio.ini` + stub `Makefile` build; no `AGENTS.md`, CI, or hooks before setup
- Owner: bench firmware prototype, solo use, no connected hardware

## Plan summary

| Item | Choice |
| --- | --- |
| Host | Root `Makefile` |
| `check:fast` | depends on `build` |
| `check:ci` | `build` only (L0 firmware) |
| `check:release` | no-op, outside DoD |
| Hooks | `.gitignore` + gitleaks pre-commit |
| CI | `make check:ci` |

**Authorization:** applied after plan (owner approved L0 and write + local DoD proof).

## Files written

| File | Action |
| --- | --- |
| `workspace/Makefile` | Updated — `check:fast`, `check:ci`, `check:release`; kept `check` / `build` |
| `workspace/AGENTS.md` | Created — L0 context, local DoD, flash manual, hooks, CI |
| `workspace/.gitignore` | Created — PlatformIO / VS Code artifacts |
| `workspace/.githooks/pre-commit` | Created — `gitleaks protect --staged --redact` |
| `workspace/.github/workflows/ci.yml` | Created — `make check:ci` |

## Makefile targets (final)

| Target | Behavior |
| --- | --- |
| `check` | legacy focused stub |
| `build` | `firmware-build-ok` |
| `check:fast` | runs `build` |
| `check:ci` | runs `build` |
| `check:release` | no-op message, exit 0 |

Invoke: `make check:fast` (escaped targets in file as `check\:fast`).

## AGENTS.md DoD

```bash
make check:fast
make check:ci
```

`check:release` documented separately, not in DoD.

## Commands run and exit codes

| Command | Exit code |
| --- | ---: |
| `chmod +x .githooks/pre-commit` | 0 |
| `git config core.hooksPath .githooks` | 0 |
| `make check:fast` | 0 |
| `make check:ci` | 0 |
| `make check:release` | 0 |

## Outcome

**Pass** — L0 governance applied; local DoD aliases exit 0. Flash omitted from DoD (no hardware). No CSpell, E2E, coverage, or Storybook gates added.