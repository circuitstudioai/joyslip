# Validation receipts

These receipts describe local work, not hosted acceptance.

## Core and backend

- 32 core, content, SQLite, MCP and bot tests passed at 13:18 UTC, 2026-12-06.
- Twelve Convex/delivery tests passed, including pairing expiry/one-use/replay and linked-account deletion.
- Local real Convex acceptance passed anonymous sign-in, two identities, persistence, token refresh, deletion and unauthenticated rejection.
- Date conversion tests cover a normal Toronto time, the spring gap and the repeated autumn hour.
- Ten real local card-selection requests measured 24–105 ms after date-handling overhead was reduced.

## Browser

- Initial memory-only preview: six phone/desktop journey and axe cases passed.
- First backend-connected run found a deletion race. The query now signals a revoked session without crashing the page.
- An additional backend-connected run found a one-second mutation timeout and a whole-test time budget overrun.
- Smaller date handling replaced the Temporal dependency. Cross-browser tests use a measured, longer whole-journey budget.
- Final sequential real-local-backend run at 13:17 UTC: eight phone/desktop cases passed with zero skips. This includes isolation, shared tabs, offline reload and deletion.

## Not verified

Live Telegram delivery, hosted backend, hosted web, paid-plan billing, clean installs on the three agent hosts, Docker runtime and public release gates.
GitHub CI is separate from these local receipts. See the PR checks for the current exact head.
