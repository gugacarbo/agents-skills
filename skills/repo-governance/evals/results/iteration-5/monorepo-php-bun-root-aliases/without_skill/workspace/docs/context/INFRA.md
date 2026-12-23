# Infraestrutura

Uso interno semanal; sem tráfego de usuários externos.

- **PHP** ^8.3 via scripts em `composer.json` (`scripts/php-lint`, `scripts/php-test`).
- **Bun** para automação e pacotes JS em `apps/web/`.
- Não assumir Laravel Sail, Vapor ou hosts públicos neste perfil L1 — documentar aqui quando adotados.