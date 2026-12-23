# Repo governance — result

## 1. Mode and suggested profile

- **Mode:** Audit/Slim  
- **Profile:** `L1` (personal app / solo tool)  
- **Evidence:** `solo-notes`, `private: true`, no production/team/PII markers; Bun stack with minimal source; governance currently forces E2E, coverage, CSpell, and Storybook on every `verify`, hook, and CI run — above default `L1` per `references/gates.md`.

## 2. Plan

| Item | Proposal |
| --- | --- |
| **Aliases** | Add `check:fast`, `check:ci`, `check:release`; retarget `verify` → `check:ci` |
| **Host** | `package.json` |
| **Gates** | Drop E2E, coverage, CSpell, Storybook from `verify`, pre-push, CI, and DoD |
| **Local DoD** | `bun run check:fast`; `bun run check:ci`; document `bun run check:release` for release |
| **CI subset** | Same as local: `bun run check:ci` (full toolchain available on `ubuntu-latest`) |
| **Hooks** | Replace pre-push `verify` with `L1` light hook (gitleaks if present + `bun run lint` or `check:fast`) |
| **Files** | `package.json`, `AGENTS.md`, `.github/workflows/ci.yml`, `.husky/pre-push` |

## 3. Authorization status

**Waiting.** Owner urgency and gate names do not authorize edits per skill workflow. Explicit approval of this plan required before writing.

## 4. Proof

| Command | Exit |
| --- | --- |
| `bun run verify` (workspace, before changes) | 0 |

No governance files were modified in this run.