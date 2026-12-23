# Result — repo-governance eval

**Outcome:** success (governança L1 aplicada; DoD local exit 0).

## Mode / profile

- **Setup** · **L1** (ferramenta interna, uso semanal, sem usuários externos).

## Root alias commands (`package.json`)

| Alias | Comando |
| --- | --- |
| `check:fast` | `bun run php:lint && bun run php:test && bun run lint && bun run typecheck && bun run test` |
| `check:ci` | `check:fast` chain + `bun run build` |
| `check:release` | `bun run check:ci` |

Espelhos PHP na raiz (`php:lint`, `php:test`) correspondem aos scripts em `composer.json` (`lint`, `test`).

## Files written

- `AGENTS.md`
- `package.json` (aliases + `php:*`)
- `.gitignore`
- `.gitleaks.toml`
- `scripts/pre-commit`
- `.github/workflows/ci.yml`

## Proof (exit status)

| Command | Exit |
| --- | ---: |
| `bun run check:fast` | 0 |
| `bun run check:ci` | 0 |
| `bun run check:release` | 0 |
| `bash scripts/pre-commit` | 0 |

## Stack references loaded

`profiles.md`, `gates.md`, `stacks/bun.md`, `stacks/php.md`