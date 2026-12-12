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
Unlinked anonymous browser credentials have no recovery. Link an invited verified email or export before clearing browser data.
Webhook replies can be retried for 15 minutes. Expired payloads are removed by the minute cleanup job.
Acknowledged payloads are removed immediately. Profile deletion removes pending payloads.
Unlinked delivery identifiers are pruned after 24 hours.

This page records product behaviour. The PRD's hosted-data review remains a release gate.
Contact: contact@circuitstudio.ca.

## Invite-only beta accounts (2026-12-12 implementation)

Hosted access requires a verified invited email. Anonymous legacy users may link their
existing cards and notes to that email in the original browser. Email links expire
in 15 minutes and are single-use. Requests have a per-invited-email cooldown.
Sign-in emails go through Resend; the hobby engine never receives email addresses.
The sending domain and sender were approved by the owner. Live delivery is not yet verified.

Operator-only invitation records contain email, expiry, revocation and last-request time.
Expired or revoked invitations stop hosted writes and Telegram delivery. Export and
confirmed deletion remain available to an authenticated account after revocation.
Deletion removes that user's invitation and authentication records as well as their profile.

Anonymous recovery stores a hashed random capability, source identity, target email
and 30-minute expiry. The original browser holds the un-hashed capability in session
storage. Transfer requires both the capability and a verified matching email. It moves
cards, saved notes and Telegram links atomically and revokes the old anonymous sessions.
If the email already owns a profile, neither profile is overwritten. The verified
recipient can export the source during the recovery window. A short-lived hashed
receipt makes a same-user transport retry safe without transferring the profile twice.
Expired capabilities and receipts are pruned by the minute cleanup job; account deletion
removes its associated records. No recoverability is promised after the capability expires.

The separate `/demo` route keeps its state in memory and makes no backend connection.
Sign-in URLs bypass service-worker caches. All pages use a no-referrer policy.
No paid plan, payments, telemetry, marketing email or inbound mailbox is enabled.
