# AGENTS.md

Lab prototype — single owner, no production users or recurring deployment.

## Stack

Bun (`bun.lock`). Scripts live in `package.json`.

## Como validar (DoD local — perfil L0)

```bash
bun install
bun run check:fast
bun run check:ci
```

`check:release` é um no-op (`exit 0`) neste perfil; não faz parte do DoD local.

## Aliases

| Alias | O que roda |
| ----- | ---------- |
| `check:fast` | lint + typecheck + test |
| `check:ci` | lint + typecheck + test (sem script `build`) |
| `check:release` | no-op — reservado para promoção futura |

## Hooks (L0)

- `.gitignore` já cobre `node_modules/`.
- Pre-commit: `gitleaks` via `scripts/githooks/pre-commit`. Ative com `git config core.hooksPath scripts/githooks`.

## CI

Nenhum workflow remoto. O DoD acima é só local até o repositório subir de perfil.