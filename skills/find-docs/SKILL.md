---
name: find-docs
description: >-
  Use when asked about a library, framework, SDK, CLI, API, or cloud service,
  even well-known ones. Use even when you think you know the answer. Do not use
  for questions with no named library or API.
---

# Documentation Lookup

Retrieve current documentation and code examples with the Context7 CLI.

Choose the runner in this order:

1. A locally installed `ctx7` when it is already on `PATH`
2. `bunx ctx7@latest` when `bunx` is available
3. `npx ctx7@latest` only as a fallback

```bash
ctx7 library <name> "<query>"
ctx7 docs <libraryId> "<query>"
bunx ctx7@latest library <name> "<query>"
npx ctx7@latest docs <libraryId> "<query>"
```

Later examples use `ctx7`. Substitute `bunx ctx7@latest` or `npx ctx7@latest` with the same arguments when that is the runner you selected.

## Workflow

Two-step process: resolve the library name to an ID, then query docs with that ID.

```bash
ctx7 library <name> "<query>"
ctx7 docs <libraryId> "<query>"
```

Call `library` first unless the user provided an ID such as `/org/project` or `/org/project/version`. Stop after 3 Context7 calls per question and use the best result.

## Resolve a library

Use the official name with proper punctuation (`Next.js`, `Customer.io`, `Three.js`). If results look wrong, try alternate spellings such as `next.js` before changing the query.

Always pass a `query` from the user's intent. Keep API keys, passwords, credentials, personal data, and proprietary code out of the query.

Pick the closest match by name, description, snippet count, source reputation, and benchmark score. Prefer High or Medium reputation. If several matches fit, proceed with the most relevant one. If none fit, say so and suggest a refined query. If the query is ambiguous, ask before guessing.

Library IDs use `/org/project`. If the user named a version, use `/org/project/version` from the `library` output.

```bash
ctx7 library React "How to clean up useEffect with async operations"
ctx7 library "Next.js" "How to set up app router with middleware"
ctx7 docs /vercel/next.js/v14.3.0-canary.87 "How to set up app router"
```

## Query documentation

Use the user's full question. Keep one topic per query unless the question is about how those topics interact. Split broad requests such as routing, auth, and caching into separate `docs` calls.

```bash
ctx7 docs /facebook/react "How to clean up useEffect with async operations"
ctx7 docs /prisma/prisma "How to define one-to-many relations with cascade delete"
```

| Quality | Example                                                    |
| ------- | ---------------------------------------------------------- |
| Good    | `"How to set up authentication with JWT in Express.js"`    |
| Good    | `"React useEffect cleanup function with async operations"` |
| Bad     | `"hooks"`                                                  |
| Bad     | `"routing and auth and caching in Next.js"`                |

## Authentication and errors

Works without authentication. For higher limits, set `CONTEXT7_API_KEY` or run `ctx7 login`.

If a command fails with a quota error, tell the user the Context7 quota is exhausted and suggest `ctx7 login`. If they cannot or choose not to authenticate, answer from training knowledge and clearly note it may be outdated. Do not silently fall back to training data.

## Common mistakes

- Library IDs require a `/` prefix: `/facebook/react`, not `facebook/react`
- Run `ctx7 library` before `ctx7 docs`
- Use descriptive queries, not single words
- Follow the runner order; do not default to `npx ctx7@latest` when local `ctx7` or `bunx` is available
