# TDD Examples

**Load this reference when:** writing the first test of a cycle, checking
whether a test is too vague, or walking through a bug fix.

## RED — Write one failing test

Write one minimal test that shows the next behavior.

Good:

```typescript
test("retries failed operations 3 times", async () => {
  let attempts = 0;
  const operation = () => {
    attempts++;
    if (attempts < 3) throw new Error("fail");
    return "success";
  };

  const result = await retryOperation(operation);

  expect(result).toBe("success");
  expect(attempts).toBe(3);
});
```

Clear name, real behavior, one thing.

Bad:

```typescript
test("retry works", async () => {
  const mock = jest
    .fn()
    .mockRejectedValueOnce(new Error())
    .mockRejectedValueOnce(new Error())
    .mockResolvedValueOnce("success");
  await retryOperation(mock);
  expect(mock).toHaveBeenCalledTimes(3);
});
```

Vague name, asserts the mock instead of the result.

## GREEN — Minimal code

Write the simplest code that passes the current test.

Good:

```typescript
async function retryOperation<T>(fn: () => Promise<T>): Promise<T> {
  for (let i = 0; i < 3; i++) {
    try {
      return await fn();
    } catch (e) {
      if (i === 2) throw e;
    }
  }
  throw new Error("unreachable");
}
```

Bad:

```typescript
async function retryOperation<T>(
  fn: () => Promise<T>,
  options?: {
    maxRetries?: number;
    backoff?: "linear" | "exponential";
    onRetry?: (attempt: number) => void;
  },
): Promise<T> {
  // extra options the test did not ask for
}
```

## Bug fix

Bug: empty email is accepted.

RED:

```typescript
test("rejects empty email", async () => {
  const result = await submitForm({ email: "" });
  expect(result.error).toBe("Email required");
});
```

Run the test and confirm it fails because the error is missing.

GREEN:

```typescript
function submitForm(data: FormData) {
  if (!data.email?.trim()) {
    return { error: "Email required" };
  }
  // remaining submit behavior stays as it was
}
```

Run the test and confirm it passes. Then refactor only if names or
duplication need cleanup.

## Code written before the test

Production code already exists for retry. Keep it. Write the missing test
above, run it, and observe the result. If it fails, make the smallest
remaining change. If it passes, confirm the assertions match the intended
behavior, then continue with the next behavior.
