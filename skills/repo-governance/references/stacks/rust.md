# Rust / Tauri

Detect Rust from `Cargo.toml`. Tauri apps also have a frontend manifest; the
skill router loads the matching frontend stack file and keeps one root alias set.

## Aliases

Cargo has no npm-style scripts. Prefer an existing `Makefile` or `justfile`.
If neither exists, create a root `Makefile`.

Typical mapping, using only tools the repo already has:

- `check:fast`: `cargo fmt --check`, `cargo clippy`, focused `cargo test`
- `check:ci`: lint, typecheck (`cargo fmt --check`, `cargo clippy`), full
  `cargo test`, and build. Missing a frontend build does not justify a
  test-only alias.
- `check:release`: profile rules; Tauri packaging stays on release when heavy

Do not add a second package manager unless the frontend already uses one.
