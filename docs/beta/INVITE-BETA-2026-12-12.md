# Free invite-only beta implementation — 2026-12-12

Owner decisions: free invite-only beta, Resend email links, existing plans only.
Abhishek will create the bot and perform hobby-safety and hosted-data reviews.
Naming the reviewer does not close those reviews. No merge/Production approval is inferred.

## Implemented

- Convex Auth email provider with 15-minute single-use links and fixed SITE_URL origin.
- Per-invited-email request cooldown. Sending uses a token-derived idempotency key,
  bounded retries for network/429/5xx failures, and no provider error-body logging.
- Internal-only `accounts:grant` and `accounts:revoke`. Public callers cannot grant themselves access.
- Access checked against a verified email and active grant on reads, writes, pairing,
  Telegram updates and scheduled delivery. Mutations check wall-clock expiry; the minute cleanup job marks expired grants revoked to invalidate reactive reads. Manual revocation invalidates reads immediately, without waiting for JWT expiry.
- Export and confirmed deletion remain available to signed-in revoked accounts.
- Legacy anonymous-profile transfer requires a 256-bit browser-held capability and
  matching verified invited email. Transfer is atomic, includes Telegram connections,
  revokes anonymous auth, and never silently overwrites a pre-existing email profile.
- Conflict recovery offers source export within the 30-minute capability window.
  Same-account network retries are idempotent; another account cannot reuse the capability.
- Email account panel, invitation gate, separate memory-only `/demo` route.
- Editable quiet hours use profile timezone and minute precision. Defaults remain 21:00–08:00.
- Convex Store implements the shared Store contract used by SQLite; auth/deletion remain provider-specific.
- Sign-in URLs bypass offline caching; shell cache version is bumped to remove old entries.
  Referrer policy is `no-referrer`.

## Operator setup — development first

1. Configure `RESEND_API_KEY` (Joyslip sending-only, domain restricted), `SENDER_EMAIL`
   (plain approved `joyslip@mail.circuitstudio.ca`) and exact `SITE_URL` in Convex.
   Never put the Resend key in Next.js/Vercel frontend variables.
2. Keep standard Convex Auth JWT keys in provider configuration. Web uses `NEXT_PUBLIC_CONVEX_URL`.
3. Through the trusted Convex dashboard/operator CLI, run internal `accounts:grant`
   with the invited email and an explicit future `expiresAt` in Unix milliseconds.
   Invitation expiry is not silently chosen by the app. Renew/revoke through the same internal functions.
4. A tester opens the web app and requests a link with that email. No automated invitation
   broadcast, marketing message or inbox is configured. There is no public grant-creation API.
5. After local and hosted acceptance, request the owner's final merge/deploy approval.

## Acceptance boundaries

- Backend tests exercise the actual Convex Auth store, token generation and verification
  with captured fictional mail. These are not proof of Resend delivery.
- `node scripts/test-local-backend.mjs` uses the real anonymous **local** Convex server.
  Its guarded helper issues synthetic codes through internal Auth store operations;
  only email delivery is bypassed. It refuses a hosted deployment.
- `JOYSLIP_TEST_CLOUD=1 npm run test:browser` additionally exercises real local-backend
  browser sign-in, same-account tabs, identity isolation, offline reload and deletion.
- The ordinary CI browser run uses the memory-only demo. Cloud-only cases are explicitly skipped.
- Earlier browser run: 10 passed, 2 failed because the new settings test used “Save settings”
  instead of the existing “Save choices” label. Selector fixed; final rerun evidence below.

## Still not complete

Real Resend delivery, live Telegram, hosted reliability, operator provisioning,
completed safety/data reviews, provider backup/retention review and clean skill installs.
Paid billing/entitlements/revenue counts are deferred, not claimed implemented.
Expired/revoked invitation emails remain operator records until deletion/removal;
profile deletion removes its verified email grant. Provider backups follow provider policy.
Unverified auth records from incomplete email attempts are subject to the remaining retention review.
No public launch, hosted deployment, paid upgrade, production cutover or release tag.

## Latest validation

- `npm run check`: 34 core tests and 20 backend tests pass.
- Production web build and the Convex-specific TypeScript configuration pass.
- Actual local backend: invited fixture-code auth, two identities, persistence,
  token refresh, deletion and signed-out rejection pass. Real email delivery is not exercised.
- `npm audit --audit-level=high`: zero vulnerabilities.
- Final real-local-backend browser run: 14 passed, zero skipped (phone and desktop, 1.2 minutes).
- Phone sign-in screenshot visually inspected; automated accessibility checks pass on the sign-in, landing and card screens.
- The Convex-specific typecheck initially exposed missing test/type exclusions and an untyped composite-index query. Configuration and typed query handlers were corrected; see final PR checks.
- Local staged-publication and existing-history Gitleaks scans pass. Exact-head CI evidence is recorded in the PR after publication.

## Screenshots

- [Phone sign-in](screenshots/2026-12-12/phone-sign-in.png)
- [Desktop sign-in](screenshots/2026-12-12/desktop-sign-in.png)

No real email addresses, credentials or family data are shown.
