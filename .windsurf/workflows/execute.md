---
description: Use when executing an implementation plan task by task. Works through each task following TDD, commits after each, and reviews progress.
---

# Execute — Plan Execution Workflow

## Overview
Execute an implementation plan task by task. Follow TDD for each task. Commit after each. Review between tasks.

## Steps

### 1. Load the Plan
- Read the plan file from `docs/plans/`
- Confirm with user which plan to execute
- Show a summary of total tasks

### 2. Execute Each Task
For each task in the plan:

#### a. Announce the Task
> "Starting Task N: [Task Name]"
> Files: [list files to create/modify]

#### b. Follow TDD (use /tdd workflow)
1. Write the failing test from the plan
2. Run it — verify it fails
3. Write minimal implementation from the plan
4. Run it — verify it passes
5. Refactor if needed

#### c. Verify
- All tests pass (not just the new one)
- No errors or warnings
- Output is clean

#### d. Commit
```bash
git add <files>
git commit -m "feat: <clear description of what was added>"
```

#### e. Mark Task Complete
Update the plan file: change `- [ ]` to `- [x]` for completed steps.

### 3. Checkpoint Every 3 Tasks
After every 3 tasks, pause and:
- Summarize what was completed
- Run full test suite
- Ask user: "Continue with next batch, or review what we've done?"

### 4. After All Tasks Complete
1. Run full test suite one final time
2. Check for any warnings or errors
3. Review against original spec — does everything match?
4. Present summary to user:
   > "All N tasks complete. Tests passing. Here's what was built: [summary]"
   > "Want me to run /review on the changes?"

### 5. Handle Failures
- If a test won't pass after reasonable effort → use /debug workflow
- If implementation deviates from plan → pause, explain deviation, get user approval
- If plan has gaps or errors → fix the plan first, then continue execution
- Never skip a failing task — resolve it before moving on
