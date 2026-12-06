# ADR 0013: Convex hosted backend

Status: accepted owner direction, 2026-12-06.

Abhishek requested a working beta and explicitly selected Convex for the backend.
This supersedes hosted Postgres in the earlier architecture recommendation.
Keep the shared TypeScript core independent of Convex.
The local SQLite path remains part of the existing skill-first requirements.

## Unresolved release decisions

Owner approved web, Telegram and skill together; beta data may use his Convex account.
US East and branch/PR publication were approved on 2026-12-06.
PRD hosted release gates remain open. No production deployment or spend is authorized by this ADR.
The owner resolved the PRD section 15 publication conflict in chat.
Use the configured organization DCO identity documented in CONTRIBUTING.md.

## Quota recovery

Read both five-hour and weekly quota before each major milestone and before long validation.
Checkpoint at 10% remaining in either window, or earlier if the next step could exceed the available budget.
Save files, test results, task state, exact next steps, and the provider reset time.
At a quota pause, schedule one continuation after the later blocking reset.
Reload the checkpoint and verify Git and provider state before resuming.
Never treat a low-quota pause as completed work.
