# Governança

## Perfil L0

| Critério | Decisão |
| --- | --- |
| Uso | protótipo de laboratório, autor único |
| Risco | baixo (sem produção, PII ou dinheiro) |
| Hooks | nenhum obrigatório; se adicionar depois, só `check:fast` |
| CI remoto | não exigido neste recorte; aliases locais prontos |

Promoção para L1+ só com autorização explícita do dono (uso recorrente, outros usuários ou deploy).

## `check:release` em L0

`bun run check:release` é **no-op** (imprime uma linha e sai 0). Não faz parte do DoD em `AGENTS.md`. Gates de release entram apenas em perfis superiores.