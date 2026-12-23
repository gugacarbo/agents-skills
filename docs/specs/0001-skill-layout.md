---
status: implemented
date: 2026-12-11
builds-on: []
implemented-by:
  - scripts/new-skill
  - scripts/skills-check
  - src/build.sh
  - src/install.sh
  - src/update.sh
  - src/tests/catalog.test.ts
  - src/tests/skills-tooling.test.ts
  - src/tests/update.test.ts
---

# Toda skill em skills/ segue um layout único que o build e o skills-check validam

## Goal

Quem cria ou edita uma skill sabe onde cada arquivo vai, o scaffold gera esse
layout, e o `skills-check` bloqueia desvios antes do merge. Cada skill tem uma
fonte só; harnesses leem essa fonte por symlink ou pelo diretório global.

## Flow

1. `bun run new-skill <nome> --description "Use when ... Do not use ..." [--with-tests]`
   cria `skills/<nome>/`.
2. O autor escreve o workflow em `SKILL.md` e move material longo ou condicional
   para `references/`. Nomes de modelo ou ferramenta de um harness ficam em
   `references/*-<harness>.md`, lidos só nesse harness.
3. `bun run skills-check` valida grafo de arquivos, frontmatter, teto de
   `SKILL.md`, description, portabilidade, symlinks e divergência; `bun run verify`
   roda tudo e o CI repete em cada PR.
4. `bun run build` gera `dist/skills/` removendo o tooling privado.
   `bun run deploy` também substitui `~/.agents/skills`.
5. `install` copia a fonte para `~/.agents/skills` e oferece symlinks em
   `~/.claude/skills`, `~/.gemini/skills`, `~/.gemini/config/skills` e
   `~/.codex/skills`. OpenCode lê `~/.agents/skills` (e, por compatibilidade,
   `~/.claude/skills`); não precisa de outra cópia.
6. `update` da fonte global relata e remove symlinks órfãos ou quebrados nesses
   destinos secundários.

## Contract

Layout de `skills/<nome>/`:

| Caminho                                      | Publicado | Papel                                                               |
| -------------------------------------------- | --------- | ------------------------------------------------------------------- |
| `SKILL.md`                                   | sim       | Entrada obrigatória; frontmatter com `name` e `description`         |
| `references/`                                | sim       | Material carregado sob demanda, referenciado a partir de `SKILL.md` |
| `references/*-<harness>.md`                  | sim       | Modelo ou ferramenta de um harness; carregado só nesse harness      |
| `scripts/`                                   | sim       | Executáveis usados pela skill em runtime                            |
| `agents/`, `reviewers/`, `rules/`, `assets/` | sim       | Conteúdo de runtime especializado                                   |
| `AGENTS.md`, `README.md`                     | sim       | Entradas extras; precisam ser seguras para quem instala             |
| `package.json`                               | não       | Tooling privado: scripts `test`, `validate`, `eval`, `build`        |
| `tests/`                                     | não       | Testes automatizados da skill                                       |
| `evals/`                                     | não       | Catálogo `evals.json`, runners e fixtures de avaliação              |
| `dev/`                                       | não       | Notas e utilitários só de desenvolvimento                           |

Frontmatter e tamanho de `SKILL.md`:

- `name`: kebab-case, até 64 caracteres, igual ao nome do diretório.
- `description`: em inglês, só gatilho, até ~40 palavras, formato positivo e
  negativo (`Use when … Do not use …`). Skills de review apontam a vizinha.
- `SKILL.md`: teto padrão 150 linhas; detalhe vai para `references/`.
  Exceções aprovadas: `test-driven-development` até 100;
  `orchestrate-implementation` até 200. `skills-check` falha quando o arquivo
  passa do teto da skill.
- Skill de terceiros: declarar `license` e `metadata.source` (URL de origem).

Texto compartilhado (`SKILL.md`, `AGENTS.md`, `README.md` e referências sem
sufixo de harness) não nomeia modelo ou ferramenta de um harness específico.

Distribuição:

- Uma skill, um lugar: a fonte deste repositório é `skills/`.
- Destinos de harness recebem symlink para a fonte instalada, nunca cópia
  manual por projeto.
- Em repositório consumidor, commitar uma árvore (`.agents/skills`) e gerar a
  do outro harness por setup/symlink.
- OpenCode lê a fonte global `~/.agents/skills`.
- O README lista toda skill ativa em "Skills incluídas", com dono, fonte e data
  da última revisão. `src/tests/catalog.test.ts` falha se faltar ou sobrar linha.

Skills de terceiros mantidas aqui:

| Skill                                                         | Origem                                                               |
| ------------------------------------------------------------- | -------------------------------------------------------------------- |
| `react-best-practices`                                        | Vercel (`metadata.author: vercel`), MIT                              |
| `web-design-guidelines`                                       | Vercel (`metadata.author: vercel`)                                   |
| `skill-master`                                                | Derivada do `skill-creator` da Anthropic, Apache-2.0 (`LICENSE.txt`) |
| `find-docs`, `test-driven-development`                        | Origem externa não registrada; completar `metadata.source`           |

O teto de linhas e a description de gatilho valem para todas as skills.

## Edge cases

| #   | WHEN ⟨trigger⟩                                                                           | THE SYSTEM SHALL ⟨response⟩                            |
| --- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| 1   | `name` difere do diretório ou não é kebab-case                                           | falhar o `skills-check` com código 32                  |
| 2   | `description` ausente, longa demais, sem gatilho negativo ou com acentuação portuguesa   | falhar o `skills-check` com código 32                  |
| 3   | diretório com nome removido pelo build (`build`, `logs`, `tests`…) fora da raiz da skill | falhar o `skills-check` com código 32                  |
| 4   | `new-skill` recebe nome inválido ou diretório existente                                  | sair com erro sem criar arquivos                       |
| 5   | `bun run build` sem `AGENTS_SKILLS_BUILD_DEPLOY=1`                                       | gerar `dist/skills/` sem tocar o destino de instalação |
| 6   | `SKILL.md` passa do teto da skill                                                        | falhar o `skills-check` com código 32                  |
| 7   | texto compartilhado nomeia modelo ou ferramenta de um harness                            | falhar o `skills-check` com código 32                  |
| 8   | symlink quebrado ou cópia divergente do mesmo nome entre árvores de harness              | falhar o `skills-check` com código 64                  |
| 9   | `update` da fonte global encontra symlink órfão ou quebrado num destino secundário       | relatar e remover o symlink                            |

## Out of scope

- Detecção de idioma além da heurística de acentuação: reabrir se descrições em outro idioma passarem.
- Origem das skills de terceiros marcadas como não registradas: completar quando confirmada.
- Reescrita dos corpos das skills com pacote próprio na #21.
- Regra anti-reinjeção, ciclo de vida por telemetria e consolidações CASA/design.

## Open questions

- [x] Testes ficam em `tests/` e notas privadas em `dev/`.
- [x] OpenCode lê a fonte global; não entra como destino extra de cópia.

## Definition of Done

```bash
bun test src/tests/skills-tooling.test.ts   # casos 1–4 e 6–8
bun test src/tests/update.test.ts           # caso 9
bun test src/tests/build.test.ts            # caso 5
bun run skills-check                        # exit 0 depois que os pacotes da #21 enxugarem os corpos
```

## Human review

- Confirmar a origem das skills de terceiros sem `metadata.source`.

## Verification

```text
bun test src/tests/skills-tooling.test.ts → 19 pass, 0 fail
bun test src/tests/update.test.ts → 6 pass, 0 fail
bun test src/tests/build.test.ts → 3 pass, 0 fail
bun run skills-check → exit 32 neste branch sozinho. Teto falhou em create-pr
258/150, find-docs 160/150, orchestrate-implementation 495/200,
test-driven-development 320/100 e using-git-worktrees 194/150. Description
falhou em create-issue, create-pr, find-docs, test-driven-development e
using-git-worktrees. Portabilidade falhou em orchestrate-implementation
SKILL.md, harness-mapping.md e orchestrate-review task-envelope.md, que
permanecem no texto da main. commit-changes 114 e skill-master 132 passaram.
```
