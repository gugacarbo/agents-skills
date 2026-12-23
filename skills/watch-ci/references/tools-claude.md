# Claude watcher tools

Read this only on Claude. Shared waiting rules stay in `SKILL.md` and
`harness-mapping.md`.

- Background command with exit notification: Claude Code `Bash` with
  `run_in_background`.
- Streaming monitor: Claude Code `Monitor`. It is killed at `timeout_ms`
  (default 5 minutes, at most 30) without the script's `RESULT`. Set the
  monitor deadline to its maximum and keep the script `--timeout` below it
  (`--timeout 1700` under a 30-minute cap).
