# Beta readiness

Status: local implementation and acceptance pass. Draft publication is approved. Not a hosted beta release.

## Scope

Abhishek requested all three surfaces: web, Telegram reference bot, installable skill.
Convex replaces the earlier hosted Postgres recommendation. SQLite remains the self-host default.
No model or email provider is needed for the anonymous-first beta.

## Validation levels

- Core tests exercise deterministic selection, actions, cadence, explicit saves and deletion.
- SQLite tests exercise a real local database, transactions and persistence.
- Convex mock tests exercise schema and identity boundaries without a server.
- Local Convex acceptance exercises a real local server and authentication.
- Browser tests exercise the built app. Cloud-mode tests require a configured local backend.
- None of these establishes hosted availability or live Telegram delivery.

## Release gates

- Dedicated Joyslip Telegram bot and private token configuration.
- Hosted credentials and callback/URL configuration. Convex region: US East, owner-approved.
- Real hosted sign-in, refresh, logout, pairing and scheduling acceptance.
- Branch and draft PR publication approved by owner on 2026-12-06. Configured organization sign-off follows CONTRIBUTING.md.
- Owner's explicit merge and Production deployment go.
- PRD HG-1 hobby safety reviewer and HG-2 hosted-data review.
- HG-5 security/trademark release checks. No public release tag has been created.

## Limits to explain to beta users

Anonymous browser credentials have no email recovery. Clearing browser data may remove access.
Telegram linking does not merge existing profiles or discard previous saved data.
Model calls and telemetry are off. No chat transcripts are saved.
Hobby content remains draft pending the named reviewer.

Local evidence is recorded in [VALIDATION.md](VALIDATION.md).
