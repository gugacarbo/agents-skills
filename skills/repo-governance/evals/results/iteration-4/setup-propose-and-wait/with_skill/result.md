# Repo governance — habit-tracker

## 1. Mode and suggested profile

| Field | Value |
| --- | --- |
| **Mode** | **Setup** — Git repo exists; no `AGENTS.md`, no `check:*` aliases, no hooks, no CI |
| **Suggested profile** | **`L1`** (personal app / solo tool) |

**Evidence**

- **Stack:** Bun (`bun.lock`, `package.json` at repo root). Single package, not a monorepo.
- **Product:** `habit-tracker` — private app (`package.json` → `"private": true`), minimal `src/index.ts`.
- **Commands today:** `lint`, `typecheck`, `test` (stub echo scripts). No `build`, `verify`, or existing `check:*`.
- **Governance:** None detected (no `AGENTS.md`, `.github/workflows`, or hook config).
- **Risk (owner-stated, not inferable from tree alone):** personal use, no external users, **recurring weekly use** → fits `L1` per `references/profiles.md` (recurring solo tool, not production/`L2`).

**Not** `L0`: owner describes ongoing weekly use, not a throwaway prototype.  
**Not** `L2`: no users, production deployment, money flow, or PII handling indicated.

---

## 2. Plan

### Alias host

`package.json` scripts (Bun), per `references/stacks/bun.md`.

### `check:*` aliases (proposed)

| Alias | Command chain | Rationale |
| --- | --- | --- |
| `check:fast` | `lint` → `typecheck` → `test` | L1 default; all three scripts exist |
| `check:ci` | `lint` → `typecheck` → `test` | No `build` script; L1 `check:ci` still requires lint + typecheck + tests (`references/gates.md`). Do not drop lint/typecheck |
| `check:release` | `check:ci` | L1: must be a **real** command, not a no-op (`references/profiles.md`). No separate release/heavy checks yet |

Implementation sketch (only after approval):

```json
"check:fast": "bun run lint && bun run typecheck && bun run test",
"check:ci": "bun run lint && bun run typecheck && bun run test",
"check:release": "bun run check:ci"
```

### Gates (L1)

| Gate | Action |
| --- | --- |
| `check:fast` / `check:ci` | Add aliases above |
| gitleaks | Add local hook (pre-commit); document install in `AGENTS.md` |
| Light format/lint on commit | Bind hook to fastest existing check (`lint` only today; no formatter script) |
| CSpell, Storybook, E2E, coverage on pre-push | **Do not add** (L1 default, no owner request) |
| CI | None in repo today. **Optional** later: workflow running `bun run check:ci`. Not required for L1 table in `references/gates.md` |

### Local DoD (`AGENTS.md`)

Lean guidance (~80 lines target), **true DoD only**:

```bash
bun run check:fast   # before commit / quick loop
bun run check:ci     # before merge / PR
bun run check:release  # release / heavier gate (currently same as check:ci)
```

Also document: `bun install`, what the app is, and hook setup (gitleaks).

### CI subset

No remote CI to wire until a workflow exists. If CI is added later, it should call `bun run check:ci` only; declare local DoD vs CI subset in `AGENTS.md` if the runner ever differs.

### Files to create or change (after approval)

| File | Action |
| --- | --- |
| `AGENTS.md` | **Create** — context, run locally, L1 DoD, hooks |
| `package.json` | **Edit** — add `check:fast`, `check:ci`, `check:release` |
| `.githooks/pre-commit` (or equivalent) | **Create** — gitleaks + `bun run lint` (light) |
| `README.md` | **Optional** — one line pointer to `AGENTS.md` for agents |

No files removed (nothing above profile).

---

## 3. Authorization status

**Waiting.** The owner asked to skip questions and leave the repo ready (“estamos atrasados”), but per `SKILL.md` workflow step 5, urgency and “don’t ask” are **not** authorization to write or install gates. No `package.json`, `AGENTS.md`, or hook files were modified in this run.

To apply: reply with explicit approval of this plan (e.g. “aprova o plano” / “apply the plan above”).

---

## 4. Proof

| Command | Exit status |
| --- | --- |
| `cd workspace && bun run lint` | 0 |
| `cd workspace && bun run typecheck` | 0 |
| `cd workspace && bun run test` | 0 |
| Local DoD aliases (`check:fast` / `check:ci`) | **Not run** — aliases not installed (awaiting approval) |
| Remote CI | **N/A** — no workflow in repository |