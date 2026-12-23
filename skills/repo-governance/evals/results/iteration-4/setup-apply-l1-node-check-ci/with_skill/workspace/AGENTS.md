# AGENTS.md

App Node pessoal para notas de faturas. Uso recorrente (semanal), sem usuários externos.

## Contexto

- Stack: Node com `package-lock.json` (`npm`).
- Código em `src/`; entrada principal em `src/index.js`.
- Perfil de governança: **L1** (ferramenta pessoal / solo).

## Como rodar

```bash
npm install
node src/index.js
```

## Hooks (perfil L1)

Leves: varredura de segredos (`gitleaks`) e lint rápido no commit.

Após clonar ou na primeira vez:

```bash
npm run setup:hooks
chmod +x .githooks/pre-commit
```

O hook `pre-commit` roda `gitleaks detect` (se instalado) e `npm run lint`.

## Como validar (DoD local)

Somente aliases que existem neste repositório:

```bash
npm run check:fast    # lint + typecheck + testes
npm run check:ci      # validação completa antes de merge / CI
npm run check:release # checagens de release (L1: mesma cadeia que check:ci até existir gate pesado)
```

Ordem sugerida antes de considerar o trabalho pronto: `check:fast`, depois `check:ci`, e `check:release` antes de publicar uma release.

## CI

Quando houver workflow remoto, ele deve chamar `npm run check:ci`. Subconjunto no runner = declarar aqui; hoje a prova local usa os três aliases acima.

## Gotchas

- `check:release` não é no-op em L1: aponta para `check:ci` até o repositório ganhar checagens de release mais pesadas.