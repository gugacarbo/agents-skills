# Repo governance result

## 1. Mode and suggested profile, with evidence

- **Mode:** Complete/Promote — governance aliases and DoD were missing/outdated; owner approved **L1**.
- **Profile:** **L1** (personal app / solo tool).
- **Evidence:** `AGENTS.md` describes a personal notes app used weekly by the owner with no external users; Bun stack with lint, typecheck, and test scripts; CASA markers present (`casa-repo-id`, `casa-tier`, etc.); no production/users/PII signals for L2.

## 2. Plan: aliases, host, gates, local DoD, CI subset, files to change

| Item | Choice |
| --- | --- |
| **Alias host** | `package.json` (Bun) |
| **check:fast** | `bun run lint && bun run typecheck && bun run test` |
| **check:ci** | same chain (no `build` script exists) |
| **check:release** | `bun run check:ci` (no separate heavy release gate yet; L1 requires a real command, not a no-op) |
| **Legacy** | keep `verify` unchanged |
| **Gates** | L1: fast lint/typecheck/test; CI alias full validation; gitleaks per profile table not added (hooks untouched per CASA scope) |
| **Local DoD** | `python3 scripts/docs-check`, `bun run check:fast`, `bun run check:ci`, `bun run check:release` |
| **CI subset** | CI still runs `bun run verify` (unchanged). Local DoD uses `check:*`; runner workflow not retargeted per CASA stack rules. |
| **Files to change** | `package.json`, `AGENTS.md` DoD block only |

**Note:** Prior DoD listed `bun run e2e` but no `e2e` script exists — removed per true DoD rules. Hooks (pre-push → `verify`) and CI (`verify` job) differ from the L1 profile table but were left untouched per `references/stacks/casa.md`.

## 3. Authorization status

**Applied after approval** — eval prompt stated L1 is approved and writing is allowed.

## 4. Proof

| Command | Exit status |
| --- | ---: |
| `python3 scripts/docs-check` | 0 |
| `bun run check:fast` | 0 |
| `bun run check:ci` | 0 |
| `bun run check:release` | 0 |