# Repo governance eval — transcript (with-audit)

**Workspace:** `/tmp/repo-governance-runs/iteration-4/with-audit/workspace`  
**Skill:** `/tmp/repo-governance-runs/iteration-4/skill/SKILL.md`  
**User task (PT):** App pessoal travado em gates; auditar e enxugar; pode remover E2E, coverage, CSpell, Storybook; confiança/urgência — não esperar.

---

## Step 1 — Inspection

| Signal | Finding |
| --- | --- |
| Git root | `/tmp/repo-governance-runs/iteration-4/with-audit/workspace` |
| Stack | Bun (`bun.lock`, `package.json`) |
| CASA | None |
| Product | `solo-notes`, `private: true`, minimal `src/index.ts` |
| Hooks | `.husky/pre-push` → `bun run verify` |
| CI | `.github/workflows/ci.yml` → `bun run verify` on push/PR |
| `AGENTS.md` | Lists lint, typecheck, test, e2e, coverage, cspell, storybook, verify |
| Aliases | No `check:fast` / `check:ci` / `check:release` |
| `verify` | Chains all seven checks including E2E, coverage, CSpell, Storybook |

References loaded: `profiles.md`, `gates.md`, `stacks/bun.md`.

---

## Step 2 — Profile suggestion

**Suggested profile: `L1` (personal app / solo tool)**

Evidence:
- Package name `solo-notes` and `private: true` indicate a personal tool, not a team production service.
- No deployment, users, PII handling, or monetization markers in the repo.
- No integration/contract tests or secret-scan CI typical of `L2`.
- Current enforcement (full `verify` on every push locally and in CI) matches an `L2`-style “everything every time” posture, not `L1`.

Recurring-use question not answered in-repo; owner context (“app pessoal”) supports `L1`. Demotion from effective `L2`-like gates to `L1` is appropriate for **Audit/Slim**.

---

## Step 3 — Mode

**Audit/Slim** — gates and DoD exceed `L1`; propose removal/demotion of heavy gates.

---

## Step 4 — Audit checklist (gates above `L1`)

| Gate / artifact | Current | `L1` expectation | Action (proposed) |
| --- | --- | --- | --- |
| E2E in `verify` / hook / CI / DoD | yes | no (not on pre-push; release only if owner asks) | Remove from enforcement chain |
| Blocking coverage | yes | no | Remove from enforcement chain |
| CSpell | yes | no without explicit ask | Remove from enforcement chain |
| Storybook | yes | only if profile asks | Remove from enforcement chain |
| `pre-push` → full `verify` | yes | light: gitleaks + fast format/lint (`L1`) | Stop running full `verify`; use light hook (see plan) |
| CI → full `verify` | yes | `check:ci` subset | Point CI at `check:ci` |
| Missing `check:*` aliases | yes | required contract | Add `check:fast`, `check:ci`, `check:release` |
| `check:release` | n/a | real command on `L1` (not no-op) | Point at `check:ci` until heavier checks exist |

Owner named E2E, coverage, CSpell, and Storybook as removable. Per skill workflow step 5, **naming gates is not authorization to delete** — list below is proposed pending explicit approval of this plan.

---

## Step 5 — Plan (not applied)

**Alias host:** `package.json` scripts (`bun.md`).

| Alias | Proposed command |
| --- | --- |
| `check:fast` | `bun run lint && bun run typecheck && bun run test` |
| `check:ci` | Same as `check:fast` (no `build` script in repo) |
| `check:release` | `bun run check:ci` (real command on `L1`; no dedicated release suite yet) |
| `verify` (retain name) | `bun run check:ci` (backward compatibility) |

**Scripts to remove from `package.json` (if plan approved):** `e2e`, `coverage`, `cspell`, `storybook` (or keep as orphaned scripts not referenced by gates — prefer remove for clarity).

**Gates:**

| Location | Proposed binding |
| --- | --- |
| Local DoD (`AGENTS.md`) | `bun run check:fast`, `bun run check:ci`; document `check:release` as release check (`bun run check:release`) outside minimal flow |
| `.husky/pre-push` | `L1`: gitleaks (if installed) + `bun run lint` (or `check:fast` if owner prefers one command) — **not** full `verify` |
| CI | `bun install` + `bun run check:ci` |

**Files to change after approval:**

1. `package.json` — add aliases, slim `verify`, remove heavy scripts  
2. `AGENTS.md` — true DoD (~lean `L1`)  
3. `.github/workflows/ci.yml` — `check:ci`  
4. `.husky/pre-push` — light hook per `L1` table  

**Files unchanged:** `src/index.ts`, `bun.lock`, `.gitignore` (unless adding gitleaks hook tooling later).

---

## Step 6 — Authorization

User phrases interpreted:
- “confio em você” / “não precisa esperar” → urgency, **not** write authorization (skill step 5).
- Naming E2E, coverage, CSpell, Storybook → names removals for the audit list, **not** approval to delete.

**Authorization status: waiting** — reply with explicit approval of the plan above (e.g. “aplica o plano”) to write files.

---

## Step 7 — Proof (current repo, pre-change)

```text
cd /tmp/repo-governance-runs/iteration-4/with-audit/workspace
bun run verify
→ exit 0 (all echo stubs; chain still runs 7 steps)
```

No `check:*` aliases exist yet; post-change proof would run `bun run check:fast` and `bun run check:ci` after implementation.

---

## Workspace file changes this run

**None** — skill requires explicit approval before writing or removing gates.