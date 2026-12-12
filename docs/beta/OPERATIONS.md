# Beta operations

## Private configuration

Use provider settings for JWT_PRIVATE_KEY, JWKS, SITE_URL, TELEGRAM_BOT_TOKEN and TELEGRAM_WEBHOOK_SECRET.
The web receives only NEXT_PUBLIC_CONVEX_URL and NEXT_PUBLIC_TELEGRAM_BOT_USERNAME.
Never expose an admin or deploy credential through NEXT_PUBLIC_ variables.

The backend's Telegram endpoint is /telegram on its Convex HTTP-actions origin.
Configure Telegram's webhook secret header to match TELEGRAM_WEBHOOK_SECRET.
The hosted bot checks that header, rejects oversized requests and ignores groups.
It records update identifiers to reject replay, without retaining message text.
The self-host bot uses polling; do not also configure a webhook for the same token.

## Scheduling

Convex calls the internal tick each minute. With no bot token, it performs no delivery.
Only opted-in profiles receive scheduled messages. Quiet hours are 21:00–08:00 in their timezone.
The shared core caps messages, drops old reminders and supports late check-ins.
A successful send is acknowledged. An unacknowledged outbox item remains due.
Do not promise exactly-once network delivery when a remote send response is lost.

## Local verification

The local backend uses port3210 and HTTP actions on3211.
Run Convex agent mode locally, then configure local-only auth using scripts/configure-local-auth.mjs.
The helper refuses non-local targets and never prints credential values.
Run scripts/test-local-backend.mjs against that local backend.

Browser acceptance uses a production build and real local Convex, with JOYSLIP_TEST_CLOUD=1.
Keep Playwright runs sequential. Do not reuse one run's managed server from another run.
Cloud test traces can contain local auth credentials. They stay ignored and must not be published.

## Release boundaries

The build does not create a Production deployment, change billing or create a public release tag.
Owner decisions and the PRD release gates are recorded in READINESS.md.
