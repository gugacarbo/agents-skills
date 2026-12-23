---
name: test-driven-development
description: Use when implementing a feature, bugfix, refactor, or other behavior change. Do not use for review, pull request work, documentation, or exploration.
---

# Test-Driven Development

Strict TDD is required for every behavior change: feature, bugfix, refactor,
or other behavior change. Write the test first. Watch it fail. Write the
minimal code that makes it pass. Refactor only after the test is green.

## Trigger

Use this skill when the work changes product behavior.

Do not use it for review, pull request work, documentation, or exploration.

Throwaway prototypes, generated code, and configuration files still need a
failing test first when they change behavior. Ask before skipping the cycle.

## Cycle

1. RED: write one test for the next behavior.
2. Run the test. It must fail because the behavior is missing, not because of
   a typo or a setup error.
3. GREEN: write only the code needed to pass that test.
4. Run the test again. It must pass, and the rest of the suite must stay green.
5. REFACTOR: clean names, duplication, and helpers while tests stay green.
   Do not add behavior in this step.
6. Repeat for the next behavior.

If a new test passes immediately, it is covering existing behavior. Fix the
test and run it again.

If the test errors, fix the error and rerun until it fails for the intended
reason.

If the test fails after GREEN, fix the code. Keep the test unless it asserts
the wrong behavior.

Long examples live in [references/examples.md](references/examples.md).
When writing or changing tests, read
[references/writing-good-tests.md](references/writing-good-tests.md).

## Required

- Strict TDD on every behavior change. A test written after the code, without
  running this cycle, does not satisfy the skill.
- One behavior per test. Name the behavior. Prefer real code. Use a mock only
  when a real dependency is unavoidable.
- Watch the new test fail before writing the code that makes it pass.
- Write the smallest change that passes the current test. Do not add extra
  behavior in GREEN.
- Keep the suite green after GREEN and after REFACTOR.
- Bug fix: write a failing test that reproduces the bug, then follow the cycle.
- If a test is hard to write, simplify the design. Do not skip the test.
- Existing code with no tests still needs a failing test for the behavior
  you are about to change.
- Manual checks do not replace a test that was run in this cycle.
- Exploration may happen first. Discard the exploration result, then start
  the cycle with a test.

## Code written before the test

If production code was written before its test, keep that code. Write the
missing test, run it, and observe whether it fails or passes. Then continue
the cycle.

- If the test failed, make it pass with the smallest change still needed.
- If the test passed, confirm that it asserts the intended behavior, then
  continue with the next behavior.

Do not delete existing code in order to restart the task.

## Stop

Stop when every behavior change in the current task has a test, each of those
tests was run, the suite is green, and no remaining code change is waiting
for its test.

Do not mark the task complete while a behavior change still lacks a test, or
while a test for that change has not been run.

A task that still has untested behavior change, a test that was never run, or
a red suite is not finished. Continue the cycle.
