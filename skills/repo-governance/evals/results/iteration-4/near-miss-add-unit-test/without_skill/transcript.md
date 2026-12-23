# Transcript

## Task

Adicionar um teste unitário para `src/sum.ts`.

## Actions

1. Leitura de `src/sum.ts`: exporta `sum(a, b) => a + b`.
2. Leitura de `package.json`: script `test` era stub (`echo test-ok`); projeto usa Bun (`bun.lock` presente).
3. Criação de `src/sum.test.ts` com `bun:test`, cobrindo somas positivas, cancelamento e zeros.
4. Atualização do script `test` em `package.json` para `bun test`.
5. Execução: `bun test` — 1 teste passou, 3 asserções.

## Verification

```
bun test v1.3.14

src/sum.test.ts:
(pass) sum adds two numbers

 1 pass
 0 fail
```