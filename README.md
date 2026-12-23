# agents-skills

Pacote de skills para agentes de codificação (VS Code, Codex, Cursor, etc.), com script orquestrador em `./skills.sh`, scripts internos em `src/` e as skills publicadas em `skills/`.

## Instalação rápida

```sh
curl -fsSL https://raw.githubusercontent.com/gugacarbo/agents-skills/main/skills.sh | sh -s -- install
```

Para instalar somente uma ou mais skills, informe os nomes depois de `install`:

```sh
./skills.sh install commit-changes
./skills.sh install commit-changes find-docs
```

## Comandos

| Comando   | Descrição                                                                                   |
| --------- | ------------------------------------------------------------------------------------------- |
| `install` | Instala as skills no diretório de destino                                                   |
| `update`  | Atualiza uma instalação existente com a versão remota                                       |
| `build`   | Gera `dist/skills/`; com `AGENTS_SKILLS_BUILD_DEPLOY=1` também substitui `~/.agents/skills` |
| `dev`     | Observa as fontes e atualiza somente `dist/skills`                                          |
| `help`    | Exibe a ajuda com os comandos disponíveis                                                   |

## Desenvolvimento das skills

A fonte de cada skill fica em `skills/<nome>/`. O layout padrão, as regras de
frontmatter e o que é publicado estão em
[docs/specs/0001-skill-layout.md](docs/specs/0001-skill-layout.md).

```sh
bun install
bun run new-skill minha-skill --description "Use when ... Do not use ..." --with-tests
bun run test            # testes globais e das skills com package.json
bun run validate:skills # validações declaradas por skill (evals.json etc.)
bun run skills-check    # grafo, frontmatter, teto, description, portabilidade e inventário
bun run verify          # tudo acima + lint, typecheck, spellcheck e build
bun run build           # gera dist/skills/ sem tocar a instalação local
bun run deploy          # build + substitui ~/.agents/skills por dist/skills
```

Skills com tooling (testes, evals, build) têm um `package.json` privado no
workspace Bun: `brainstorm`, `commit-changes`, `orchestrate-implementation`,
`orchestrate-review`, `repo-governance` e `skill-master`. Manifests, `tests/`,
`evals/` e `dev/`
são removidos pelo build; o artefato instalado contém só o runtime.

`bun run deploy` apaga **todo** o conteúdo de `~/.agents/skills` antes de copiar,
inclusive skills de outras origens.

## Opções do `install`

| Opção             | Descrição                                                                           |
| ----------------- | ----------------------------------------------------------------------------------- |
| `-p, --path PATH` | Instala as skills no caminho especificado                                           |
| `-g, --global`    | Força `~/.agents/skills` como destino (sempre pede confirmação)                     |
| `--init`          | Clona o repositório via `git clone` em vez de copiar os arquivos                    |
| `--instructions`  | Copia o `README.md` do repositório para o destino                                   |
| `--fresh`         | Remove as skills existentes no destino antes de instalar (preserva outros arquivos) |
| `-y, --yes`       | Aprova automaticamente a instalação local (não pula confirmação global)             |
| `-h, --help`      | Exibe a ajuda do comando                                                            |

Além das opções, o comando aceita um ou mais nomes de skills. Quando nenhum
nome é informado, todas as skills disponíveis são instaladas.

## Opções do `update`

| Opção             | Descrição                                        |
| ----------------- | ------------------------------------------------ |
| `-p, --path PATH` | Atualiza as skills no caminho especificado       |
| `-g, --global`    | Atualiza `~/.agents/skills`                      |
| `-y, --yes`       | Sobrescreve automaticamente se houver diferenças |
| `-h, --help`      | Exibe a ajuda do comando                         |

## Variáveis de ambiente

| Variável                     | Padrão                                         | Descrição                                                 |
| ---------------------------- | ---------------------------------------------- | --------------------------------------------------------- |
| `AGENTS_SKILLS_OWNER`        | `gugacarbo`                                    | Owner do GitHub para clone e download                     |
| `AGENTS_SKILLS_REPO`         | `agents-skills`                                | Nome do repositório no GitHub                             |
| `AGENTS_SKILLS_REF`          | `latest`                                       | Release usada no download; `--init` usa `main` por padrão |
| `AGENTS_SKILLS_REPO_URL`     | `https://github.com/$OWNER/$REPO.git`          | URL completa do repositório Git                           |
| `AGENTS_SKILLS_ARCHIVE_URL`  | URL do asset `agents-skills.tar.gz` da Release | URL alternativa do pacote de distribuição                 |
| `AGENTS_SKILLS_BUILD_DEPLOY` | `0`                                            | `1` faz o build substituir o destino de instalação        |
| `AGENTS_SKILLS_BUILD_TARGET` | `~/.agents/skills`                             | Destino substituído quando o deploy está ativo            |
| `AGENTS_SKILLS_BUILD_OUTPUT` | `dist/skills`                                  | Saída do build (termine o caminho em `/skills`)           |
| `AGENTS_SKILLS_PROMPT_INPUT` | `/dev/tty`                                     | Origem de entrada para prompts interativos (test seam)    |
| `NO_COLOR`                   | —                                              | Desabilita saída colorida no terminal                     |

## Skills incluídas

Inventário das skills ativas. **Fonte** é o único lugar onde a skill é editada;
**Última revisão** é a data da última revisão do `SKILL.md`. Atualize a linha no
mesmo PR que cria, revisa ou remove uma skill.

| Skill                        | Descrição                                                         | Dono       | Fonte                                                                           | Última revisão |
| ---------------------------- | ----------------------------------------------------------------- | ---------- | ------------------------------------------------------------------------------- | -------------- |
| `brainstorm`                 | Resolve decisões de intenção, escopo e trade-off com apoio visual | @gugacarbo | [skills/brainstorm](skills/brainstorm/SKILL.md)                                 | 2026-12-23     |
| `commit-changes`             | Cria commits com mensagens no padrão Conventional Commits         | @gugacarbo | [skills/commit-changes](skills/commit-changes/SKILL.md)                         | 2026-12-23     |
| `create-issue`               | Triagem e redação de issues (básica, user story ou Epic)          | @gugacarbo | [skills/create-issue](skills/create-issue/SKILL.md)                             | 2026-12-23     |
| `create-pr`                  | Prepara e abre Pull Requests isolando o trabalho pretendido       | @gugacarbo | [skills/create-pr](skills/create-pr/SKILL.md)                                   | 2026-12-23     |
| `find-docs`                  | Busca documentação atualizada de bibliotecas e frameworks         | @gugacarbo | [skills/find-docs](skills/find-docs/SKILL.md)                                   | 2026-12-23     |
| `orchestrate-implementation` | Executa um plano de implementação com várias tarefas e reviews    | @gugacarbo | [skills/orchestrate-implementation](skills/orchestrate-implementation/SKILL.md) | 2026-12-23     |
| `orchestrate-review`         | Review roteado de PR, branch, commits ou diff                     | @gugacarbo | [skills/orchestrate-review](skills/orchestrate-review/SKILL.md)                 | 2026-12-23     |
| `react-best-practices`       | Regras de performance para React e Next.js (Vercel)               | @gugacarbo | [skills/react-best-practices](skills/react-best-practices/SKILL.md)             | 2026-12-23     |
| `repo-governance`            | Configura governança proporcional ao risco, só sob demanda        | @gugacarbo | [skills/repo-governance](skills/repo-governance/SKILL.md)                       | 2026-12-23     |
| `skill-master`               | Criação, edição e avaliação de skills reutilizáveis para agentes  | @gugacarbo | [skills/skill-master](skills/skill-master/SKILL.md)                             | 2026-12-23     |
| `test-driven-development`    | Fluxo guiado por testes para features e correções                 | @gugacarbo | [skills/test-driven-development](skills/test-driven-development/SKILL.md)       | 2026-12-23     |
| `watch-ci`                   | Acompanha o CI de um PR e avisa quando termina ou falha           | @gugacarbo | [skills/watch-ci](skills/watch-ci/SKILL.md)                                     | 2026-12-23     |
| `web-design-guidelines`      | Review de UI contra as Web Interface Guidelines                   | @gugacarbo | [skills/web-design-guidelines](skills/web-design-guidelines/SKILL.md)           | 2026-12-23     |

## Exemplos

### Instalação

```sh
# Instala na pasta atual se ela terminar em skills; caso contrário, em ~/.agents/skills
./skills.sh install

# Instalação com aprovação automática (apenas local)
./skills.sh install --yes

# Instalar em um caminho específico
./skills.sh install --path ~/.codex/skills

# Instalar somente uma skill
./skills.sh install commit-changes --path ~/.codex/skills

# Instalar mais de uma skill
./skills.sh install commit-changes find-docs --path ~/.codex/skills

# Instalação global
./skills.sh install --global

# Clonar o repositório em vez de copiar
./skills.sh install --init --path ~/.agents/skills

# Copiar também o README.md
./skills.sh install --instructions --path ~/.agents/skills

# Substituir as skills instaladas, preservando arquivos auxiliares do destino
./skills.sh install --fresh --path ~/.agents/skills

# Via curl (bootstrap remoto)
curl -fsSL https://raw.githubusercontent.com/gugacarbo/agents-skills/main/skills.sh | sh -s -- install
curl -fsSL https://raw.githubusercontent.com/gugacarbo/agents-skills/main/skills.sh | sh -s -- install commit-changes find-docs
curl -fsSL https://raw.githubusercontent.com/gugacarbo/agents-skills/main/skills.sh | sh -s -- install --global
```

### Desenvolvimento local

```sh
# Gera dist/skills/ sem alterar ~/.agents/skills.
./skills.sh build

# Gera e substitui ~/.agents/skills (apaga o que houver lá).
AGENTS_SKILLS_BUILD_DEPLOY=1 ./skills.sh build

# Gera e atualiza dist/skills sempre que skills/ mudar, sem publicar
# em ~/.agents/skills.
./skills.sh dev
```

### Atualização

```sh
# Atualização interativa (detecta destino automaticamente)
./skills.sh update

# Atualização com sobrescrita automática
./skills.sh update --yes

# Atualizar um caminho específico
./skills.sh update --path ~/.agents/skills

# Atualização global
./skills.sh update --global

# Via curl
curl -fsSL https://raw.githubusercontent.com/gugacarbo/agents-skills/main/skills.sh | sh -s -- update --global
```

### Usando um fork ou uma versão específica

```sh
AGENTS_SKILLS_OWNER=meu-fork AGENTS_SKILLS_REF=v1.2.0 ./skills.sh install --global
```

## Estrutura do projeto

```
.
├── skills.sh              # Entrypoint público; suporta bootstrap via curl | sh
├── src/                   # Instalação, atualização, build e testes do runtime
├── scripts/               # Hooks, verify, skills-check, new-skill, docs-check, release
├── docs/specs/            # Specs (layout de skill); docs/archive/ guarda histórico
├── .github/workflows/     # CI (verify em PRs), release, docs-check, gitleaks
├── dist/skills/           # Artefato local gerado, ignorado pelo Git
└── skills/                # Fonte das skills instaláveis (uma pasta por skill)
```

O comando `./skills.sh install` copia as skills de `dist/skills/` diretamente
para o destino escolhido. Nomes posicionais limitam a cópia às skills
selecionadas. A pasta `skills/` é a fonte única; o CI gera o pacote de
distribuição ao publicar uma tag `v*`. Depois da instalação, o comando oferece
instalar a mesma seleção para `~/.claude/skills`, `~/.gemini/skills`,
`~/.gemini/config/skills` e `~/.codex/skills`; cada destino já usado como
principal não entra na pergunta. Ao aceitar, o instalador pergunta se deve
criar symlinks apontando para o destino principal (padrão); respondendo `n`,
ele faz uma cópia independente que preserva skills já existentes em cada
destino.

OpenCode lê a fonte global `~/.agents/skills` (e, por compatibilidade,
`~/.claude/skills`). Não é necessário copiar o pacote para
`~/.config/opencode/skills`. Em um repositório consumidor, commitar só
`.agents/skills` e gerar a árvore do outro harness por symlink; o
`skills-check` falha se a mesma skill divergir entre essas árvores.

O `update` da fonte global (`~/.agents/skills`) relata e remove symlinks
órfãos ou quebrados nos destinos secundários.

## Distribuição por GitHub Releases

`dist/` existe somente como saída local de build e não é versionado. O workflow
`.github/workflows/release.yml` dispara automaticamente em pushes na `main`
que alteram arquivos distribuíveis (`skills/**`, `skills.sh`, `src/install.sh`,
`src/update.sh`, `src/build.sh`, `scripts/package-release.sh` e `README.md`),
calcula a próxima versão `vX.Y.Z` a partir dos Conventional Commits, testa, gera
e publica `agents-skills.tar.gz` como Release `latest`. Também é possível
disparar manualmente pelo `workflow_dispatch` (informando uma tag existente ou
deixando em branco para incremento automático). O pacote contém as skills prontas, o instalador,
o atualizador e o README da mesma versão; o consumidor não precisa de Bun.

```sh
# Publicar uma versão a partir de um commit já enviado ao GitHub
git tag v1.2.0
git push origin v1.2.0

# Gerar o pacote localmente, sem instalar em ~/.agents/skills
bun run build
sh scripts/package-release.sh

# Instalar uma versão publicada específica
AGENTS_SKILLS_REF=v1.2.0 ./skills.sh install --path ~/.codex/skills
```

Sem `AGENTS_SKILLS_REF`, install e update baixam a Release marcada como latest.
Branches e commits sem Release não são versões instaláveis pelo download padrão;
`--init` continua disponível para clonar as fontes. Para republicar uma tag ainda
sem Release, execute manualmente o workflow Release skills informando a tag existente.

O CI roda `bun run verify` em cada PR e o pre-push repete a validação
localmente, sem criar commits de arquivos gerados. Remover
`dist/` da árvore versionada não remove as cópias presentes no histórico anterior.
