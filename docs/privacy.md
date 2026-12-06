# Joyslip beta data

Joyslip is for adults. Children are represented only by age bands.
Do not enter children's names, birthdays or photos.

## Stored data

- Onboarding answers, optional nickname, timezone and chosen interests.
- Cards, explicit actions, check-in choices and rest periods.
- Short notes only after an explicit save.
- Messaging consent and pause settings.
- A Telegram chat identifier when connected.
- Authentication and delivery metadata needed to operate the service.

Joyslip does not store chat transcripts or free-text check-in messages.
Ordinary bot messages are used for that request and discarded.
No model receives profile data. The model layer and telemetry are off in this beta.

## Storage modes

Self-hosted skill and bot data stays in the operator's SQLite file.
Hosted data uses Convex. The owner selected US East on 2026-12-06.
The web app keeps an account-scoped offline copy in that user's browser.
That copy never supplies authentication for server writes.
It is removed when the user signs out or deletes their profile.
The memory-only preview does not make an offline profile copy.

## Choices and removal

Use You to inspect saved notes, export data or delete everything.
On Telegram, use /saved, /export and /delete. Deletion needs confirmation.
Use /stop to disable messages immediately. Pause offers 1, 2 or 4 weeks.

Pairing codes expire after 15 minutes and work once. Only their hashes are stored.
Pairing does not merge existing profiles or discard earlier saved data.
Anonymous browser credentials have no email recovery. Export before clearing browser data.
Webhook replies can be retried for 15 minutes. Expired payloads are removed by the minute cleanup job.
Acknowledged payloads are removed immediately. Profile deletion removes pending payloads.
Unlinked delivery identifiers are pruned after 24 hours.

This page records product behaviour. The PRD's hosted-data review remains a release gate.
Contact: contact@circuitstudio.ca.
