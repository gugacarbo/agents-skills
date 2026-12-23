# AGENTS.md

```yaml
casa-repo-id: agent-skills # usado em referências cross-repo (repo:ADR-0001)
casa-tier: T0 # T0 (leve) | T1 (padrão) — STANDARD §3
casa-version: 1.13 # versão do contrato CASA adotado (promessa do repo, ADR-0010)
casa-standard-ref: 96f8d30197ebb7a5ddf11cd47ad14256b1a55767 # versão do casa-standard de origem — o casa-init carimba
```

> Padrão: https://github.com/atplus-digital/casa-standard (STANDARD.md)
> ROUTER (CASA §4): carga sempre, teto ~150 linhas. Só alto-ROI transversal.
> Estourou o teto → conteúdo desce para docs/context/, fica o ponteiro.
> ⚠️ NÃO usar @import para colar capítulos: @import expande tudo no launch.
> Regras de um pacote específico → <subdir>/AGENTS.md (lazy nativo, nearest-wins).

## Contexto em 5 linhas

Repositório de skills reutilizáveis para agentes Codex e integrações relacionadas.
As skills publicadas são pastas com `SKILL.md` e runtime; algumas têm tooling privado de desenvolvimento.
O workspace usa Bun para descobrir e executar os packages privados em `skills/*`.
Scripts de build/teste usam Bash, Python e Node conforme a skill.

## Rules

### Não edite os arquivos em /dist; esses arquivos sempre são gerados com script

## Artefatos publicados

- `dist/` é saída local de build, ignorada pelo Git. Não a leia, pesquise,
  edite ou use como fonte, salvo pedido explícito do usuário.
- A fonte de verdade é `skills/*`. O CI (`release.yml`) gera e publica
  `agents-skills.tar.gz` como GitHub Release a cada push na `main`.
- Layout de skill, frontmatter e o que é publicado:
  `docs/specs/0001-skill-layout.md`. Crie skills com `bun run new-skill`.

## Infra & ambientes

<!-- Onde roda; o que é self-hosted. ⚠️ Liste ferramentas que NUNCA usar
     (ex.: "Supabase self-hosted → nunca usar o supabase CLI").
     Detalhe extenso → docs/context/INFRA.md (ponteiro no mapa abaixo). -->

## Como rodar localmente

```bash
bun install
bun run test
bun run build    # só gera dist/skills/
bun run deploy   # gera e SUBSTITUI ~/.agents/skills inteiro
```

## Como validar (DoD global do repo)

```bash
bun run test            # exit 0
bun run build           # artefatos publicados válidos
bun run skills-check    # grafo, frontmatter, teto, description e inventário
bun run verify          # gate completo; o CI roda em cada PR
```

## Como fazer deploy

<!-- Ferramenta/script oficial, ordem, e o que NÃO fazer. -->

## Git & PRs

Use um worktree quando houver WIP, trabalho em paralelo ou pedido explícito. Caso
contrário, trabalhe no checkout atual se estiver limpo e na branch da tarefa.
Prefira a ferramenta nativa do harness; recorra a `git worktree` só se não houver.

## Gotchas

<!-- Conhecimento NÃO-INFERÍVEL que já custou tentativas falhas. Todo gotcha
     descoberto pelo agente DEVE ser registrado aqui. -->

- `package.json` dentro de `skills/*` é tooling privado: o build remove manifests,
  locks e diretórios de desenvolvimento antes de copiar para `dist/`.
- O hook `scripts/pre-commit` usa `scripts/shared.sh`; não mover o arquivo sem
  atualizar o caminho do source.
- `skills/skill-master` validate (`scripts/quick_validate.py`) usa PyYAML se
  disponível; sem o pacote cai num parser mínimo de frontmatter. Não deixar o
  monorepo build depender de `pip install PyYAML` para passar.
- Não use `test-staged` no hook: o pacote raiz não expõe um runner
  Jest/Vitest detectável. O `scripts/pre-commit` seleciona testes por escopo:
  runtime raiz roda `bun run test`, e mudanças em uma skill rodam somente o teste
  daquela skill.
- O build remove diretórios chamados `build`, `logs`, `tests`, `dev`, `evals`
  etc. em qualquer nível; o `skills-check` falha (código 32) se algum aparecer
  fora da raiz da skill.
- `cspell` usa `useGitignore`; num worktree dentro de `.claude/` (ignorado) ele
  checa 0 arquivos e sai 1. Rode o spellcheck num checkout fora de `.claude/`.
- `skills/brainstorm/package.json` aponta para `tests/tests.test.ts`
  conforme a convenção das suítes de teste.
- `skills/*/evals` é tooling privado de avaliação: o build remove o diretório;
  o `skills-check` considera catálogos/runners, mas ignora `evals/fixtures` e
  `evals/results`.

- Em build temporário, aponte `AGENTS_SKILLS_BUILD_OUTPUT` para um caminho
  terminado em `/skills`. Nomes de saída como `build` são removidos pela
  limpeza do próprio build. O deploy é opt-in (`AGENTS_SKILLS_BUILD_DEPLOY=1`).

- Evals de orquestração devem somar a telemetria do controlador e dos
  descendentes; tempo de gravação de artefatos não mede execução. Preserve
  tentativas com falha de ambiente/limite separadas dos reviews completos.

## Mapa de contexto

<!-- Índice dos capítulos (docs/context/), cada um com QUANDO carregar.
     Capítulo = estado atual, imperativo, atemporal. Decisão datada = ADR. -->

| Capítulo       | Quando carregar |
| -------------- | --------------- |
| (nenhum ainda) | —               |

## Mapa de docs

- Comportamento: `docs/specs/` (READMEs GERADOS — não editar) · Histórico não normativo: `docs/archive/`
- Validar: `scripts/docs-check` · Regenerar índices: `scripts/docs-check --emit-index`
