---
description: Use when reviewing code - either your own before committing or reviewing changes made by others.
---

# Review — Code Review Workflow

## Pre-Review Checklist
Before reviewing any code, verify:
- [ ] You understand the feature/fix being implemented
- [ ] You have access to the spec or requirements
- [ ] You know what the code is supposed to do

## Review Process

### 1. Understand Intent
- What problem does this code solve?
- What was the design decision?
- Does it match the spec/plan?

### 2. Check Against Plan
- Does each task match its spec?
- Are there missing tasks or extra unplanned work?
- Are there deviations from the approved design?

### 3. Code Quality Review
Check for:
- **Correctness** — Does it actually work? Edge cases handled?
- **Tests** — Does every behavior have a test? Were tests written first?
- **Simplicity** — Is this the simplest solution? YAGNI violations?
- **DRY** — Any duplicated logic that should be extracted?
- **Naming** — Are names clear and descriptive?
- **Error handling** — Are errors handled properly (not swallowed)?
- **Security** — Input validation? Injection risks? Secrets exposed?
- **Performance** — Any obvious N+1 queries, unnecessary loops, memory leaks?

### 4. Report Issues by Severity

**Critical (blocks progress):**
- Bugs that will cause failures
- Security vulnerabilities
- Missing tests for core behavior
- Spec violations

**Warning (should fix):**
- Code style inconsistencies
- Missing edge case tests
- Unclear naming
- Minor DRY violations

**Note (nice to have):**
- Suggestions for improvement
- Alternative approaches worth considering

### 5. Verify Fixes
After issues are addressed:
- Re-run all tests
- Confirm no new warnings or errors
- Verify the fix actually resolves the issue
- Check that no new issues were introduced
