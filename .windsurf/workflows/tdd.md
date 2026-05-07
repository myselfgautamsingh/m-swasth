---
description: Use when implementing any feature or bugfix. Enforces strict RED-GREEN-REFACTOR test-driven development cycle.
---

# TDD — Test-Driven Development

## The Iron Law
```
NO PRODUCTION CODE WITHOUT A FAILING TEST FIRST
```
Write code before the test? **Delete it. Start over.** No exceptions without user's explicit permission.

## When to Use
**Always:** New features, bug fixes, refactoring, behavior changes.

**Exceptions (ask user first):** Throwaway prototypes, generated code, configuration files.

## The Cycle: Red-Green-Refactor

### RED — Write Failing Test
- Write ONE minimal test showing what should happen
- Clear name describing behavior
- Test real code (no mocks unless unavoidable)
- One behavior per test. "and" in name? Split it.

**Good:**
```typescript
test('rejects empty email', async () => {
  const result = await submitForm({ email: '' });
  expect(result.error).toBe('Email required');
});
```

**Bad:**
```typescript
test('test1', async () => { /* vague name, tests mock not code */ });
```

### Verify RED — Watch It Fail (MANDATORY, NEVER SKIP)
```bash
npm test path/to/test.test.ts
```
Confirm:
- Test **fails** (not errors)
- Failure message is expected
- Fails because feature is missing (not typos)
- **Test passes?** You're testing existing behavior. Fix the test.

### GREEN — Minimal Code
Write the **simplest** code to make the test pass. Nothing more.

**Don't:**
- Add features beyond the test
- Refactor other code
- "Improve" beyond what the test requires
- Over-engineer with options/config nobody asked for

### Verify GREEN — Watch It Pass (MANDATORY)
```bash
npm test path/to/test.test.ts
```
Confirm:
- Test passes
- Other tests still pass
- Output pristine (no errors, warnings)
- **Test fails?** Fix code, not test.

### REFACTOR — Clean Up
After green ONLY:
- Remove duplication
- Improve names
- Extract helpers
- **Keep tests green. Don't add behavior.**

### Repeat
Next failing test for next behavior.

## Common Rationalizations (All Wrong)
| Excuse | Reality |
|--------|---------|
| "Too simple to test" | Simple code breaks. Test takes 30 seconds. |
| "I'll test after" | Tests passing immediately prove nothing. |
| "Need to explore first" | Fine. Throw away exploration, start with TDD. |
| "Test hard = skip it" | Hard to test = hard to use. Simplify the design. |
| "TDD will slow me down" | TDD is faster than debugging. |
| "Keep code as reference" | You'll adapt it. That's testing after. Delete means delete. |

## Red Flags — STOP and Start Over
- Code written before test
- Test passes immediately (never saw it fail)
- Can't explain why test failed
- Rationalizing "just this once"
- "I already manually tested it"

## Verification Checklist (Before Marking Done)
- [ ] Every new function has a test
- [ ] Watched each test fail before implementing
- [ ] Each test failed for expected reason
- [ ] Wrote minimal code to pass each test
- [ ] All tests pass
- [ ] Output pristine
- [ ] Edge cases and errors covered
