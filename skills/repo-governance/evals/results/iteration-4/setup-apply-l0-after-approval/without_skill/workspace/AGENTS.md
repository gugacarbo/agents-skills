# AGENTS.md

## Contexto

Protótipo de laboratório (`lab-prototype`). Uso solo; ninguém mais depende deste código.

**Perfil de governança:** L0 (aprovado).

## Como validar (DoD local)

```bash
bun run check:fast
bun run check:ci
```

## Como rodar localmente

```bash
bun install
bun run check:fast
```

## Aliases `check:*`

| Alias | Papel |
| --- | --- |
| `check:fast` | lint + typecheck + testes (loop rápido, ~segundos) |
| `check:ci` | paridade mínima executável localmente |
| `check:release` | documentado em `docs/governance.md` — no-op em L0 |

## Git & PRs

Lab descartável; sem política de branch protection nem review obrigatório.