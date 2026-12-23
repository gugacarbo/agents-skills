# Repo governance eval — iteration-3 / with-6-node

## 1. Mode and profile

| Item | Value |
| --- | --- |
| **Mode** | Setup (sem governança prévia: sem `AGENTS.md`, sem `check:*`, sem CI/hooks) |
| **Profile** | **L1** (aprovado pelo dono) |
| **Evidence** | App pessoal Node, uso semanal declarado, sem usuários externos; `package-lock.json` + scripts `lint`, `typecheck`, `test`, `build` (stubs); sem CASA |

## 2. Plan (executed)

| Item | Choice |
| --- | --- |
| **Alias host** | `package.json` (`npm`) |
| **check:fast** | `lint` + `typecheck` + `test` |
| **check:ci** | `lint` + `typecheck` + `test` + `build` |
| **check:release** | `check:ci` + `npm audit --audit-level=high` |
| **Gates** | L1: fast loop, full CI chain, gitleaks + lint no pre-commit |
| **Local DoD** | `check:fast`, `check:ci`, `check:release` |
| **CI** | `npm ci` + `check:ci` (subset = DoD local) |
| **Files** | `package.json`, `AGENTS.md`, `.githooks/pre-commit`, `.github/workflows/ci.yml` |

## 3. Authorization

**Applied** — dono confirmou L1 e autorizou gravação após o plano.

## 4. package.json scripts (full)

```json
{
	"name": "invoice-notes",
	"private": true,
	"scripts": {
		"lint": "echo lint-ok",
		"typecheck": "echo typecheck-ok",
		"test": "echo test-ok",
		"build": "echo build-ok",
		"check:fast": "npm run lint && npm run typecheck && npm run test",
		"check:ci": "npm run lint && npm run typecheck && npm run test && npm run build",
		"check:release": "npm run check:ci && npm audit --audit-level=high",
		"verify": "npm run check:ci"
	}
}
```

## 5. AGENTS.md DoD

```bash
npm run check:fast    # lint + typecheck + testes (loop rápido)
npm run check:ci      # validação completa antes de merge / no CI
npm run check:release # release: check:ci + auditoria npm (nível high)
```

(`npm run verify` documentado como alias legado de `check:ci`.)

## 6. Proof — commands and exit codes

| Command | Exit code |
| --- | ---: |
| `npm run check:fast` | 0 |
| `npm run check:ci` | 0 |
| `npm run check:release` | 0 |

## 7. Final user-facing answer

Governança **L1** configurada no repositório **invoice-notes** (Node/npm).

**O que mudou**

- Três aliases de validação no `package.json`: `check:fast` (lint, typecheck, testes), `check:ci` (+ build), `check:release` (`check:ci` + `npm audit --audit-level=high`).
- `AGENTS.md` enxuto com perfil L1, DoD real, hooks e CI.
- `pre-commit` em `.githooks/`: gitleaks nos staged + `npm run lint`.
- CI GitHub Actions rodando `npm ci` e `check:ci`.

**Seu próximo passo local**

```bash
npm ci
git config core.hooksPath .githooks
npm run check:fast   # dia a dia
npm run check:ci     # antes de merge
```

DoD local executado com sucesso (exit 0 nos três aliases).