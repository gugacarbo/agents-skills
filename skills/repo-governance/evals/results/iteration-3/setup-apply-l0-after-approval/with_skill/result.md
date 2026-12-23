# Eval run result — with-2-setup-l0

## Skill

- **Loaded:** `/tmp/repo-governance-runs/iteration-3/skill/SKILL.md` (`repo-governance`)
- **References:** `references/profiles.md`, `references/gates.md`, `references/stacks/bun.md`
- **Mode:** Setup | **Profile:** L0 (owner-approved: lab prototype, solo, no other users)

## Evidence for L0

- `lab-prototype` private Bun repo with stub `lint` / `typecheck` / `test` scripts
- No CI, no CASA, no `AGENTS.md` before setup
- Owner stated lab-only use and approved **L0**

## Plan (presented before apply)

| Item | Choice |
| --- | --- |
| Host | `package.json` scripts (Bun + `bun.lock`) |
| `check:fast` | `lint` + `typecheck` + `test` |
| `check:ci` | same full chain (no `build` script exists) |
| `check:release` | no-op, documented outside DoD |
| Hooks | existing `.gitignore` + `.githooks/pre-commit` → gitleaks |
| CI | none (L0; no workflow added) |
| Local DoD | `check:fast`, `check:ci` only |

**Authorization:** applied — owner approved L0 and allowed writing after the plan.

## Files written

| File | Action |
| --- | --- |
| `workspace/package.json` | Updated — added `check:fast`, `check:ci`, `check:release` |
| `workspace/AGENTS.md` | Created — context, L0 profile, local DoD, release no-op, hooks, setup |
| `workspace/.githooks/pre-commit` | Created — `gitleaks protect --staged --redact` |

**Also run (not committed):** `git config core.hooksPath .githooks` in the workspace.

## package.json scripts (final)

| Script | Command |
| --- | --- |
| `lint` | `echo lint-ok` |
| `typecheck` | `echo typecheck-ok` |
| `test` | `echo test-ok` |
| `check:fast` | `bun run lint && bun run typecheck && bun run test` |
| `check:ci` | `bun run lint && bun run typecheck && bun run test` |
| `check:release` | `echo 'check:release is a no-op on L0 (lab profile)'` |

## AGENTS.md DoD

Local DoD (must exit 0):

```bash
bun run check:fast
bun run check:ci
```

`check:release` documented under **Release checks**, not in the DoD block.

## Commands run and exit codes

| Command | Exit code |
| --- | ---: |
| `chmod +x .githooks/pre-commit` | 0 |
| `git config core.hooksPath .githooks` | 0 |
| `bun run check:fast` | 0 |
| `bun run check:ci` | 0 |
| `bun run check:release` | 0 |

## Final user-facing answer

Configurei a governança **L0** deste protótipo de laboratório Bun.

**Perfil L0** — gates leves: `check:fast` e `check:ci` rodam lint, typecheck e testes; `check:release` é no-op e fica fora do DoD.

**Arquivos:** `package.json` com os três aliases `check:*`, `AGENTS.md` com o DoD local real, e `.githooks/pre-commit` com gitleaks nos staged.

**Prova local:** `bun run check:fast` e `bun run check:ci` saíram com código 0.

Após clonar em outra máquina, rode uma vez:

```bash
git config core.hooksPath .githooks
```

CI não foi adicionado — adequado para L0 sem usuários externos.