# ADR 0013: Convex hosted backend

Status: accepted owner direction, 2026-12-06.

Abhishek requested a working beta and explicitly selected Convex for the backend.
This supersedes hosted Postgres in the earlier architecture recommendation.
Keep the shared TypeScript core independent of Convex.
The local SQLite path remains part of the existing skill-first requirements.

## Unresolved release decisions

The owner is clarifying the first beta surface and hosted data policy.
PRD hosted release gates remain open. No production deployment or spend is authorized by this ADR.
PRD section 15 forbids pushes, while AGENTS.md requests pull requests.
Keep work local until that publication conflict is resolved.

## Quota recovery

Read both five-hour and weekly quota before each major milestone and before long validation.
Checkpoint at 10% remaining in either window, or earlier if the next step could exceed the available budget.
Save files, test results, task state, exact next steps, and the provider reset time.
At a quota pause, schedule one continuation after the later blocking reset.
Reload the checkpoint and verify Git and provider state before resuming.
Never treat a low-quota pause as completed work.
