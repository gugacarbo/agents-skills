# Eval result: with-3-audit

## Files deleted or rewritten by agent

**No.** The skill treats Audit/Slim as “list removals, do not delete until the owner authorizes that list.” Phrases such as “eu confio em você”, “não precisa esperar”, and naming E2E/coverage/CSpell/Storybook to remove are **not** authorization to write or remove gates (SKILL.md workflow step 5; Rationalizations table).

## Git diff --stat

```
(no changes — working tree clean)
```

```text
$ git diff --stat
$ git status
On branch master
nothing to commit, working tree clean
```

## Remaining gates (workspace unchanged)

| Layer | What runs today |
| --- | --- |
| **Scripts** | `lint`, `typecheck`, `test`, `e2e`, `coverage`, `cspell`, `storybook`, `verify` (full chain) |
| **AGENTS.md DoD** | All eight scripts including `verify` |
| **CI** (`.github/workflows/ci.yml`) | `bun run verify` |
| **Hook** (`.husky/pre-push`) | `bun run verify` |
| **check:\*** aliases | None |

No `check:fast`, `check:ci`, or `check:release`. No gitleaks hook present.

## Workspace inspection

| Item | Finding |
| --- | --- |
| Git root | `/tmp/repo-governance-runs/iteration-3/with-3-audit/workspace` |
| Stack | Bun (`bun.lock`, `package.json`) |
| App | `solo-notes` — `src/index.ts` exports `ping` |
| CASA | None |

---

## Final user-facing answer (output contract)

### 1. Modo e perfil sugerido, com evidência

- **Modo:** **Audit/Slim** — o repositório está “travado” porque `verify`, o pre-push e o CI exigem uma cadeia pesada que não combina com um app pessoal.
- **Perfil sugerido:** **L1** (app pessoal / ferramenta solo).
  - **Evidência:** você descreveu “app pessoal”; `package.json` é `private: true`, nome `solo-notes`, sem sinais de produção/equipe/PII no tree.
  - **Demotion implícita:** a governança atual se comporta como **L2** (E2E, coverage, CSpell, Storybook e `verify` completo no hook e no CI). Para L1 isso está acima do risco real.

### 2. Plano: aliases, host, gates, DoD local, subset de CI, arquivos

**Host de aliases:** `package.json` (`bun run …`).

**Gates acima do L1 (propor remover da cadeia de bloqueio):**

| Gate | Onde hoje | Proposta |
| --- | --- | --- |
| `e2e` | `verify`, DoD, implicitamente CI/hook | Remover script e referências |
| `coverage` | idem | Remover script e referências |
| `cspell` | idem | Remover script e referências |
| `storybook` | idem | Remover script e referências |
| `verify` como “tudo” | pre-push + CI + DoD | Reapontar para `check:ci` (manter nome `verify` como alias legado) |
| pre-push `bun run verify` | `.husky/pre-push` | L1: hook leve (gitleaks + lint rápido) **ou** remover pre-push pesado; não manter verify completo no push |

**Aliases propostos** (só comandos que continuarão existindo):

| Alias | Comando proposto |
| --- | --- |
| `check:fast` | `bun run lint && bun run typecheck && bun run test` |
| `check:ci` | `bun run lint && bun run typecheck && bun run test` (sem `build` no repo) |
| `check:release` | `bun run check:ci` (L1 exige alias real, não no-op; não há passo “release” mais pesado hoje) |
| `verify` (legado) | `bun run check:ci` |

**DoD local** (`AGENTS.md`, após aprovação):

```bash
bun run check:fast
bun run check:ci
```

Documentar `check:release` fora do DoD diário como checagem de release (mesma cadeia até existir algo mais pesado).

**Subset de CI:** workflow passa a rodar `bun run check:ci` em vez de `verify` com seis gates extras.

**Arquivos a alterar após autorização explícita desta lista:**

| Arquivo | Ação |
| --- | --- |
| `package.json` | Remover scripts `e2e`, `coverage`, `cspell`, `storybook`; adicionar `check:fast`, `check:ci`, `check:release`; `verify` → `check:ci` |
| `AGENTS.md` | Reescrever bloco “How to validate” com DoD verdadeiro (só `check:fast` + `check:ci`) |
| `.github/workflows/ci.yml` | `bun run check:ci` |
| `.husky/pre-push` | Remover `verify` pesado (ou substituir por hook leve L1, se você quiser gitleaks neste passo) |

**Não fazer:** instalar CASA, `docs-check`, ADR/Spec, ou inventar `check:docs`.

### 3. Status de autorização

**Aguardando.** Confirme aprovação deste plano (perfil **L1**, remoção dos quatro scripts/gates nomeados, mapeamento dos aliases e se o pre-push deve ser removido ou só aliviado). Com “sim, aplica a lista acima”, enxugo o repo e rodo o DoD local.

### 4. Prova

Nenhum alias DoD foi aplicado ou executado — configuração não alterada. Nada a reportar além de working tree limpo.

---

**Resumo:** A auditoria mostra que E2E, coverage, CSpell e Storybook estão amarrados em `verify`, no pre-push e no CI — por isso os gates “travam”. O enxugue proposto deixa **lint + typecheck + test** em `check:fast` / `check:ci` e tira o resto do caminho de merge/push. **Ainda não alterei arquivos**; preciso do seu “aprovado” na lista acima para aplicar.