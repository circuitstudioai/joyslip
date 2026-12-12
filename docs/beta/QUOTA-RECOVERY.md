# Quota recovery runbook

The owner requested use of the available five-hour and weekly quotas.
Check both with the OpenClaw session_status tool before each major milestone and long verification run.
Do not interpret a missing quota snapshot as unlimited capacity.

Checkpoint before either balance reaches 10%, or earlier when the next work unit may exceed it.
Save edited files and update the task checkpoint before pausing. Do not claim tests passed unless completed.
The task checkpoint is outside the public repository at operations/joyslip/CHECKPOINT.md in the agent workspace.

If quota blocks continuation, create one confirmed one-shot automation for the blocking reset time.
Use the later reset when both windows are exhausted. If no reset is available, use four hours after the failure.
The continuation reloads the checkpoint, checks both quotas and verifies local Git and provider state.
Resume the same task without duplicating completed external actions.
Do not resume an input-blocked task automatically. Do not create concurrent code writers.

No retry is currently scheduled: the build has not reached a quota limit.
