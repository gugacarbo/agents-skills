# Repo governance — result

## 1. Mode and suggested profile, with evidence

**Mode:** Setup (no prior `AGENTS.md`, `check:*` aliases, hooks, or CI).

**Profile:** **L0** (owner-approved).

| Evidence | Reading |
| -------- | ------- |
| User stated lab prototype; no other users | Low blast radius, no team coordination |
| No deploy/CI workflows, no production manifests | Not in production |
| `private: true`, stub lint/typecheck/test only | Personal experiment |
| No recurring-use or PII signals in repo | Stays L0 per `references/profiles.md` |

**Stack:** Bun (`bun.lock` + `package.json` scripts). Loaded `references/stacks/bun.md`. No CASA markers — `casa.md` not loaded.

## 2. Plan: aliases, host, gates, local DoD, CI subset, files to change

| Item | Choice |
| ---- | ------ |
| Alias host | `package.json` scripts |
| `check:fast` | `lint` → `typecheck` → `test` |
| `check:ci` | Same chain (no `build` script exists) |
| `check:release` | `exit 0` no-op (L0; documented outside DoD) |
| Gates | Lint, typecheck, tests via aliases only; no CSpell/E2E/coverage |
| Hooks | Existing `.gitignore` + `gitleaks` pre-commit under `scripts/githooks/` |
| Local DoD | `bun run check:fast` and `bun run check:ci` |
| CI subset | None (no remote runner configured) |

**Files created or updated:**

- `package.json` — added `check:fast`, `check:ci`, `check:release`
- `AGENTS.md` — minimal L0 DoD and hook notes
- `scripts/githooks/pre-commit` — gitleaks when available
- `bun.lock` — restored valid minimal lockfile after `bun install` removed invalid stub (stack detection)

**Repo config:** `git config core.hooksPath scripts/githooks` (local to this clone).

## 3. Authorization status

**Applied after approval** — owner confirmed L0 and authorized writing after the plan.

## 4. Proof

Commands run from repository root `/tmp/rg-eval-iter4-with-l0/workspace`:

| Command | Exit code |
| ------- | --------- |
| `bun run check:fast` | 0 |
| `bun run check:ci` | 0 |
| `bun run check:release` | 0 |

All local DoD aliases passed.