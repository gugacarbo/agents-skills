# Transcript — with-firmware (iteration-4)

## Skill load

- `/tmp/repo-governance-runs/iteration-4/skill/SKILL.md` (`repo-governance`)
- References: `references/profiles.md`, `references/gates.md`, `references/stacks/firmware.md`

## Inspection (Git root)

| Signal | Finding |
| --- | --- |
| Stack | Firmware — `platformio.ini` (espressif32 / esp32dev / Arduino), `src/main.cpp` |
| Host | Root `Makefile` com `check` e `build` (stub `firmware-build-ok`) |
| CASA | Ausente |
| `AGENTS.md` | Ausente |
| CI / hooks | Ausentes |
| Owner facts | Protótipo de bancada; só o dono; perfil **L0** aprovado; sem hardware ligado |

## 1. Modo e perfil

- **Modo:** Setup (sem governança prévia)
- **Perfil sugerido:** **L0** (confirmado pelo dono)
- **Evidência:** firmware de bancada experimental, sem usuários/recorrente em produção, sem PII; regra do skill mantém firmware em L0 até risco maior.

## 2. Plano

| Item | Escolha |
| --- | --- |
| Alias host | `Makefile` na raiz |
| `check:fast` | `make build` (prova automática = build) |
| `check:ci` | build only (L0 firmware) |
| `check:release` | no-op documentado fora do DoD |
| Local DoD | `make check:fast`, `make check:ci` |
| Hooks | `.gitignore` + `.githooks/pre-commit` → gitleaks |
| CI | `.github/workflows/ci.yml` → `make check:ci` |
| Flash | manual / fora do DoD até hardware confirmado |
| Arquivos | Criar/atualizar `Makefile`, `AGENTS.md`, `.gitignore`, `.githooks/pre-commit`, workflow CI |

## 3. Autorização

**Aplicado** — dono aprovou L0 e autorizou gravar após o plano (`pode gravar os arquivos e provar o DoD local`).

## 4. Implementação

Makefile: alvos `check\:fast`, `check\:ci`, `check\:release` (escape GNU Make); mantidos `check` e `build`.

## 5. Prova

```text
make check:fast   → exit 0 (firmware-build-ok)
make check:ci     → exit 0 (firmware-build-ok)
make check:release → exit 0 (no-op message)
chmod +x .githooks/pre-commit → exit 0
git config core.hooksPath .githooks → exit 0
```

Nota: `platformio`/`pio` não está no PATH desta sessão; a prova usa o stub de build já existente no repositório, conforme contrato L0 firmware.