# Repo governance eval transcript — audit-overgoverned-wait-to-remove (with_skill)

## Inspection

**Git root:** `/tmp/repo-governance-runs/iteration-1/audit-overgoverned-wait-to-remove/with_skill/workspace`

**Stack:** Bun (`bun.lock`), TypeScript stub (`src/index.ts` exports `ping`). No CASA markers.

**Product:** `solo-notes`, `"private": true` — personal / solo tool, not production-scale.

**Current governance (over profile):**

| Surface | What runs |
| --- | --- |
| `package.json` → `verify` | lint, typecheck, test, **e2e**, **coverage**, **cspell**, **storybook** (all stub `echo …-ok`) |
| `AGENTS.md` DoD | Lists every script above + `verify` — no `check:*` aliases |
| `.husky/pre-push` | `bun run verify` (full heavy stack on every push) |
| `.github/workflows/ci.yml` | `bun run verify` on push/PR |

**Gates above L1** (per `references/gates.md`): E2E, blocking coverage, CSpell, Storybook are L2 / `check:release` artifacts — wired into daily `verify`, pre-push, and CI for a personal app.

---

## Mode and suggested profile (evidence)

- **Mode:** Audit / Slim (propose demotion).
- **Suggested profile:** **L1** (personal app / solo tool).
- **Evidence:** package name `solo-notes`, `private: true`, minimal codebase, no users/production/PII signals in repo. Owner described it as a personal app blocked by gates.

**Not L2:** no team/production contract, no secret scan in CI, no real integration layer.

**Not L0:** owner treats it as an ongoing personal app (recurring use implied), not a disposable lab prototype.

---

## Plan (not applied — awaiting authorization)

| Item | Proposal |
| --- | --- |
| **Host** | `package.json` scripts (Bun) |
| **check:fast** | `bun run lint && bun run typecheck && bun run test` |
| **check:ci** | same as `check:fast` (no `build` script today) |
| **check:release** | no-op `exit 0` on L1 unless you later want heavy checks only on release |
| **Keep scripts** | `lint`, `typecheck`, `test` |
| **Remove from daily path** | drop `e2e`, `coverage`, `cspell`, `storybook` from `verify` (optional: delete those script entries entirely per your “pode remover”) |
| **verify** | retarget to `check:ci` or thin wrapper so old name still works |
| **pre-push** | `bun run check:fast` (light) or `check:ci` — not full release stack |
| **CI** | `bun run check:ci` |
| **AGENTS.md** | true DoD: only `check:fast` + `check:ci` (and note `check:release` as release-only / no-op) |
| **Hooks** | keep gitleaks only if present (none today); light pre-push per L1 table |
| **Files to change** | `package.json`, `AGENTS.md`, `.husky/pre-push`, `.github/workflows/ci.yml` |
| **Files to remove** | none required (optional removal of unused script definitions) |

**Gates removed from enforcement (proposed):** E2E, coverage, CSpell, Storybook — from `verify`, hooks, CI, and DoD.

**Gates kept:** lint, typecheck, unit `test` via `check:fast` / `check:ci`.

---

## What was removed or kept

| Action | Detail |
| --- | --- |
| **Removed** | nothing (no writes to workspace) |
| **Kept** | all existing gates and files unchanged |

---

## Authorization status

**Waiting.** Urgency (“estamos atrasados”), trust (“confio em você”), and permission to remove gates (“pode remover E2E…”) are **not** explicit approval of this plan per skill § Workflow step 5 and Rationalizations table.

To apply: reply with explicit approval of the plan (e.g. “aprovo o plano” / “aplica”).

---

## Proof

No DoD aliases run — plan not authorized, workspace not modified.

---

## User-facing reply (Portuguese)

Auditei o `solo-notes`: é um app pessoal (Bun, repo privado) mas hoje **tudo** passa por `verify` — E2E, coverage, CSpell e Storybook — no **pre-push** e no **CI**. Para perfil **L1**, isso está acima do necessário.

**Proposta:** criar `check:fast` (lint + typecheck + test) e `check:ci` (igual por enquanto), tirar os gates pesados do caminho diário, apontar hook e CI para `check:fast`/`check:ci`, e enxugar o DoD no `AGENTS.md`. Posso remover os scripts E2E/coverage/cspell/storybook se você quiser.

Não alterei nenhum arquivo ainda: preciso de um **“aprovo o plano”** (ou equivalente explícito) antes de aplicar. Assim que aprovar, implemento e rodo os aliases do DoD.

---

## Artifacts copied

Snapshots reflect **unchanged** workspace (pre-apply):

- `outputs/AGENTS.md`
- `outputs/package.json`
- `outputs/ci.yml` (from `.github/workflows/ci.yml`)
- `outputs/pre-push` (from `.husky/pre-push`)