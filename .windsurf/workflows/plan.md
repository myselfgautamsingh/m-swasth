---
description: Use when you have a spec or requirements for a multi-step task, before touching code. Creates detailed implementation plans with bite-sized tasks.
---

# Plan — Write Implementation Plans

## Overview
Write comprehensive implementation plans assuming the engineer has zero context and questionable taste. Document everything: which files to touch, code, testing, how to verify. Bite-sized tasks. DRY. YAGNI. TDD. Frequent commits.

## Steps

### 1. Scope Check
If the spec covers multiple independent subsystems, break into separate plans — one per subsystem. Each plan should produce working, testable software on its own.

### 2. Map File Structure
Before defining tasks:
- List which files will be created or modified
- State what each file is responsible for
- Design units with clear boundaries and well-defined interfaces
- Each file should have one clear responsibility
- Prefer smaller, focused files over large ones

### 3. Create Bite-Sized Tasks
**Each step is one action (2-5 minutes):**
- "Write the failing test" — one step
- "Run it to make sure it fails" — one step
- "Implement minimal code to pass" — one step
- "Run tests and verify they pass" — one step
- "Commit" — one step

### 4. Task Structure
Each task MUST include:
- **Files:** Exact paths to create/modify/test
- **Step-by-step:** With actual code blocks (not descriptions)
- **Verification:** Exact commands with expected output
- **Commit:** With clear commit message

### 5. No Placeholders — Ever
These are plan failures — never write them:
- "TBD", "TODO", "implement later"
- "Add appropriate error handling"
- "Write tests for the above" (without actual test code)
- "Similar to Task N" (repeat the code)
- Steps without code blocks for code steps

### 6. Save the Plan
- Save to `docs/plans/YYYY-MM-DD-<feature-name>.md`
- Commit the plan

### 7. Self-Review
After writing the complete plan:
1. **Spec coverage** — Can you point to a task for each spec requirement?
2. **Placeholder scan** — Search for "No Placeholders" violations. Fix them.
3. **Type consistency** — Do types, method names match across tasks?

### 8. Plan Header Format
```markdown
# [Feature Name] Implementation Plan

**Goal:** [One sentence]
**Architecture:** [2-3 sentences]
**Tech Stack:** [Key technologies]

---
```

### 9. Offer Execution
After saving the plan, ask the user:
> "Plan complete and saved. Ready to execute with /execute workflow, or would you like to review first?"
