---
description: Use BEFORE any creative work - creating features, building components, adding functionality. Explores intent, requirements, and design before implementation.
---

# Brainstorm — Turn Ideas Into Designs

**HARD GATE: Do NOT write any code, scaffold any project, or take any implementation action until you have presented a design and the user has approved it.**

## Steps

### 1. Explore Project Context
- Check files, docs, recent changes in the project
- Understand what already exists

### 2. Ask Clarifying Questions
- Ask questions **one at a time** (not all at once)
- Prefer multiple choice when possible
- Focus on: purpose, constraints, success criteria
- If project is too large for one spec, decompose into sub-projects first

### 3. Propose 2-3 Approaches
- Present options with trade-offs
- Lead with your recommendation and explain why
- Keep it conversational

### 4. Present the Design
- Present in sections scaled to complexity
- Ask after each section: "Does this look right so far?"
- Cover: architecture, components, data flow, error handling, testing strategy
- Design for isolation: each unit has one purpose, communicates through well-defined interfaces

### 5. Design Principles
- **YAGNI ruthlessly** — Remove unnecessary features
- **Isolation** — Break into smaller units with one clear purpose each
- **In existing codebases** — Follow existing patterns. Don't propose unrelated refactoring
- **Testability** — If it's hard to test, the design is too complex

### 6. Write Design Doc
- Save to `docs/specs/YYYY-MM-DD-<topic>-design.md`
- Commit the design document

### 7. Self-Review the Spec
After writing the spec, check with fresh eyes:
1. **Placeholder scan** — Any "TBD", "TODO", incomplete sections? Fix them
2. **Internal consistency** — Do sections contradict each other?
3. **Scope check** — Focused enough for one implementation plan?
4. **Ambiguity check** — Could any requirement be interpreted two ways? Pick one

### 8. User Review Gate
Ask the user to review the written spec before proceeding:
> "Spec written and committed to `<path>`. Please review it and let me know if you want changes before we start the implementation plan."

### 9. Transition to Implementation
- Use the /plan workflow to create a detailed implementation plan
- Do NOT start coding directly
