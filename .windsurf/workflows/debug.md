---
description: Use for ANY technical issue - test failures, bugs, unexpected behavior, performance problems, build failures. Enforces systematic 4-phase root cause debugging.
---

# Debug — Systematic Debugging

## The Iron Law
```
NO FIXES WITHOUT ROOT CAUSE INVESTIGATION FIRST
```
If you haven't completed Phase 1, you CANNOT propose fixes.

## When to Use
**Every technical issue.** Especially when:
- Under time pressure (emergencies make guessing tempting)
- "Just one quick fix" seems obvious
- You've already tried multiple fixes
- You don't fully understand the issue

## Phase 1: Root Cause Investigation

**BEFORE attempting ANY fix:**

1. **Read Error Messages Carefully**
   - Don't skip past errors or warnings
   - Read stack traces completely
   - Note line numbers, file paths, error codes

2. **Reproduce Consistently**
   - Can you trigger it reliably?
   - What are the exact steps?
   - If not reproducible → gather more data, don't guess

3. **Check Recent Changes**
   - Git diff, recent commits
   - New dependencies, config changes
   - Environmental differences

4. **Gather Evidence in Multi-Component Systems**
   - Add diagnostic logging at EACH component boundary
   - Log what enters and exits each component
   - Run once to see WHERE it breaks
   - THEN investigate that specific component

5. **Trace Data Flow**
   - Where does bad value originate?
   - What called this with bad value?
   - Keep tracing up until you find the source
   - Fix at source, not at symptom

## Phase 2: Pattern Analysis

1. **Find Working Examples** — Locate similar working code in same codebase
2. **Compare Against References** — Read reference implementations COMPLETELY (don't skim)
3. **Identify Differences** — List every difference, however small
4. **Understand Dependencies** — What components, settings, environment does this need?

## Phase 3: Hypothesis and Testing

1. **Form Single Hypothesis** — "I think X is the root cause because Y"
2. **Test Minimally** — SMALLEST possible change, one variable at a time
3. **Verify** — Did it work? Yes → Phase 4. No → Form NEW hypothesis. DON'T add more fixes on top.
4. **When You Don't Know** — Say "I don't understand X". Don't pretend.

## Phase 4: Implementation

1. **Create Failing Test** — Simplest reproduction, automated if possible. Use /tdd workflow.
2. **Implement Single Fix** — ONE change. No "while I'm here" improvements.
3. **Verify Fix** — Test passes? No other tests broken? Issue resolved?
4. **If Fix Doesn't Work:**
   - < 3 attempts: Return to Phase 1 with new info
   - **≥ 3 attempts: STOP. Question the architecture. Discuss with user.**

## Red Flags — STOP and Return to Phase 1
- "Quick fix for now, investigate later"
- "Just try changing X and see"
- "Add multiple changes, run tests"
- Proposing solutions before tracing data flow
- "One more fix attempt" after 2+ failures
- Each fix reveals new problem in different place

## Common Rationalizations (All Wrong)
| Excuse | Reality |
|--------|---------|
| "Issue is simple" | Simple issues have root causes too |
| "Emergency, no time" | Systematic is FASTER than thrashing |
| "Just try this first" | First fix sets the pattern. Do it right. |
| "Multiple fixes saves time" | Can't isolate what worked. Causes new bugs. |
| "I see the problem" | Seeing symptoms ≠ understanding root cause |
