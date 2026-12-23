# Modes

Load this when routing Direct Mode, a same-HEAD request, or Second Opinion.

## Direct Mode

Use Direct Mode only when all three gates hold together:

1. The current session did not write the reviewed code.
2. The change is small and cohesive (for example ≤10 files or ≤400 lines).
3. Routing inspection finds no critical risk.

Critical risk means plausible serious authorization bypass, tenant leakage,
incorrect money movement, irreversible data loss or destructive external effects.
Judge changed behavior and impact, not filenames or auth/async keywords.

When the gates hold, the controller loads the General prompt, performs that
review, and stops without a subagent. Disclose Direct Mode and the lost
independent agent. Do not send a dispatch start message that pretends a
subagent was selected.

If any gate fails, dispatch an independent primary reviewer.

If Direct Mode later names a concrete specialist risk, leave Direct Mode and
dispatch Risk with that named question. Mandatory Adversarial `FINAL_PASS`
still follows `SKILL.md` when the changed behavior can cause a listed critical
effect. Direct Mode does not skip that final coverage.

## Same HEAD

After a verdict, do not start another independent review of the same HEAD
unless the user explicitly requests one. A re-review after fixes is a new HEAD:
scope it to previous findings plus `fix_base..fix_head` unless the fixes widen
impact.

MEDIUM or LOW findings do not reopen the same HEAD.

## Second Opinion

Use Second Opinion when the user explicitly asks for another review of the same
HEAD, or reports that a prior review already ran in another model or tool.

Dispatch one reviewer. Scope the question to critical invariants, blind spots
and untested assumptions on the most sensitive files. Do not run a broad
General pass. The stop rule, LOW policy, model policy, grouped read-only Git
and same-HEAD rule still apply.

Do not start Second Opinion unless the user explicitly requested it.
