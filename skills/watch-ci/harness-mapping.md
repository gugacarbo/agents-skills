# Harness mapping for the watcher

Read this when arming the watcher. A native monitor always wins; otherwise use
the background watcher, or a streaming monitor only in the case its row
describes. Never claim a capability the harness lacks.

| Harness capability                                                          | How to wait for CI                                                                                                                                                                          |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Native PR/CI monitor (tool or system instruction)                           | Use it and follow its rules. Do not run the script. A settings toggle (auto-fix, auto-merge) is not one.                                                                                    |
| Background command with a notification when it exits                        | Default. Start the script in the background with notify-on-exit (for example `notify_on_exit`, or Claude Code `Bash` with `run_in_background`). Read its output once, after the exit event. |
| Streaming monitor that turns each output line into an event, with an expiry | Only when the user wants each failure as it lands and CI is expected to end before the expiry. See [Streaming monitors](#streaming-monitors).                                               |
| Background command without exit notification                                | Do not arm a watcher. Take the snapshot, report what is pending and say the result will not arrive by itself.                                                                               |
| Run that ends by handing back to a caller (subagent, delegated task)        | Do not arm a watcher. Return the snapshot with the pinned SHA and pending checks; the caller arms it.                                                                                       |
| No background commands                                                      | Same as above. A foreground wait over a few minutes blocks the session; run it only if the user asks to wait in the foreground.                                                             |

## Streaming monitors

A streaming monitor (for example Claude Code `Monitor`) wakes you on each `FAIL`
line, but it is killed at its own deadline (`Monitor`: `timeout_ms`, default 5
minutes, at most 30) without the script's `RESULT` or summary.

- Set the monitor deadline to its maximum and the script's `--timeout` clearly
  below it (`--timeout 1700` under a 30-minute cap), so the script reports
  first.
- A `FAIL` event is an early warning. Wait for `RESULT` before pushing fixes,
  unless the watcher runs with `--fail-fast`.
- If the monitor expires anyway, take one snapshot and continue with a
  background watcher; do not re-arm a stream that will report the same
  failures again.

## Pitfalls

- Reading a background command's output (for example `shell_output`) while it
  runs is polling, even when each call is cheap.
- The `--interval` is the watcher's own API cadence, not the agent's. Keep it at
  20 seconds or more; the agent only wakes on events.
- Set `--timeout` above the slowest expected pipeline, and below any deadline
  the harness puts on the command. A timeout ends with `PENDING` lines, not a
  verdict.
