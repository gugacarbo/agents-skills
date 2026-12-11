---
status: implemented
date: 2026-12-11
builds-on: []
implemented-by:
  - scripts/new-skill
  - scripts/skills-check
  - src/build.sh
  - src/tests/skills-tooling.test.ts
---

# Toda skill em skills/ segue um layout único que o build e o skills-check validam

## Goal

Quem cria ou edita uma skill sabe onde cada arquivo vai, o scaffold gera esse
layout, e o `skills-check` bloqueia desvios antes do merge.

## Flow

1. `bun run new-skill <nome> --description "Use when ..." [--with-tests]` cria
   `skills/<nome>/`.
2. O autor escreve o workflow em `SKILL.md` e move material longo ou condicional
   para `references/`.
3. `bun run skills-check` valida grafo de arquivos, frontmatter e nomes
   reservados; `bun run verify` roda tudo e o CI repete em cada PR.
4. `bun run build` gera `dist/skills/` removendo o tooling privado.
   `bun run deploy` também substitui `~/.agents/skills`.

## Contract

Layout de `skills/<nome>/`:

| Caminho                                      | Publicado | Papel                                                               |
| -------------------------------------------- | --------- | ------------------------------------------------------------------- |
| `SKILL.md`                                   | sim       | Entrada obrigatória; frontmatter com `name` e `description`         |
| `references/`                                | sim       | Material carregado sob demanda, referenciado a partir de `SKILL.md` |
| `scripts/`                                   | sim       | Executáveis usados pela skill em runtime                            |
| `agents/`, `reviewers/`, `rules/`, `assets/` | sim       | Conteúdo de runtime especializado                                   |
| `AGENTS.md`, `README.md`                     | sim       | Entradas extras; precisam ser seguras para quem instala             |
| `package.json`                               | não       | Tooling privado: scripts `test`, `validate`, `eval`, `build`        |
| `tests/`                                     | não       | Testes automatizados da skill                                       |
| `evals/`                                     | não       | Catálogo `evals.json`, runners e fixtures de avaliação              |
| `dev/`                                       | não       | Notas e utilitários só de desenvolvimento                           |

Frontmatter de `SKILL.md`:

- `name`: kebab-case, até 64 caracteres, igual ao nome do diretório.
- `description`: em inglês, até 1024 caracteres, diz o que faz e quando usar.
- Skill de terceiros: declarar `license` e `metadata.source` (URL de origem).

Skills de terceiros mantidas aqui:

| Skill                                                         | Origem                                                               |
| ------------------------------------------------------------- | -------------------------------------------------------------------- |
| `react-best-practices`                                        | Vercel (`metadata.author: vercel`), MIT                              |
| `web-design-guidelines`                                       | Vercel (`metadata.author: vercel`)                                   |
| `skill-master`                                                | Derivada do `skill-creator` da Anthropic, Apache-2.0 (`LICENSE.txt`) |
| `find-docs`, `test-driven-development`, `using-git-worktrees` | Origem externa não registrada; completar `metadata.source`           |

## Edge cases

| #   | WHEN ⟨trigger⟩                                                                           | THE SYSTEM SHALL ⟨response⟩                            |
| --- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| 1   | `name` difere do diretório ou não é kebab-case                                           | falhar o `skills-check` com código 32                  |
| 2   | `description` ausente, longa demais ou com acentuação portuguesa                         | falhar o `skills-check` com código 32                  |
| 3   | diretório com nome removido pelo build (`build`, `logs`, `tests`…) fora da raiz da skill | falhar o `skills-check` com código 32                  |
| 4   | `new-skill` recebe nome inválido ou diretório existente                                  | sair com erro sem criar arquivos                       |
| 5   | `bun run build` sem `AGENTS_SKILLS_BUILD_DEPLOY=1`                                       | gerar `dist/skills/` sem tocar o destino de instalação |

## Out of scope

- Detecção de idioma além da heurística de acentuação: reabrir se descrições em outro idioma passarem.
- Origem das skills de terceiros marcadas como não registradas: completar quando confirmada.

## Open questions

- [x] Testes ficam em `tests/` e notas privadas em `dev/`.

## Definition of Done

```bash
bun test src/tests/skills-tooling.test.ts   # 3/3 — casos 1, 2, 3, 4
bun test src/tests/build.test.ts            # 4/4 — caso 5
bun run skills-check                        # exit 0
```

## Human review

- Confirmar a origem das skills de terceiros sem `metadata.source`.

## Verification

```text
bun test src/tests/skills-tooling.test.ts → 3 pass, 0 fail
bun test src/tests/build.test.ts → 4 pass, 0 fail
bun run skills-check → exit 0, 0 metadado(s)
```
