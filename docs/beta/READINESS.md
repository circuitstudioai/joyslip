# Beta readiness

Status (2026-12-12): implementation merged; production Convex backend deployed and access-boundary smoke checks pass. **Not yet a beta-user-ready release.**

## Scope and decisions

- Free invite-only beta; billing deferred. Hosted web first, Telegram and installable skill also in scope.
- Convex in US East. SQLite remains the self-host default.
- Recoverable hosted accounts use Resend email links and verified-email invitation grants.
- `/demo` is memory-only and separate from hosted accounts. No model provider is required.
- Owner authorized merge and deployment on 2026-12-12. Existing-plan/no-upgrade restriction remains.

## Verified evidence

- PR #2 merged at `2b24114bc195f9660418d8ac5a147689832f16cc`; all three checks passed on reviewed source `e4cef08`.
- 34 core and 20 backend tests passed; 14 phone/desktop browser cases passed against the real local backend.
- Production build, TypeScript checks, dependency audit and secret scan passed before merge.
- Production backend deployed from the merge commit. Hosted smoke verifies health, auth public keys, unsigned-webhook rejection, signed-out profile rejection, uninvited read/write/pairing rejection and signed-in export availability.
- Synthetic authentication records were deleted after smoke testing. No invitation grants or real family data were seeded.
- These results do not establish live email, invited hosted-browser recovery or live Telegram delivery.

## Remaining release gates

- Resolve frontend hosting: accessible Vercel team is Hobby; owner retained existing-plan policy. No public frontend deployed.
- Configure a Joyslip-specific domain-restricted `RESEND_API_KEY` in Convex and exact frontend `SITE_URL`. Sender is configured. DNS publication does not establish Resend-account verification or delivery.
- Complete hosted invited sign-in, recovery, refresh, logout, revocation, export and deletion acceptance with owner-controlled tester inboxes.
- Owner approved/completed hobby-safety and hosted-data reviews on 2026-12-13, message 8178: [approval record](REVIEW-CHECKLIST.md), [hobby sheet](HOBBY-SAFETY-REVIEW.md). This gate is closed; technical acceptance remains open.
- Dedicated Telegram bot/private token, webhook and quiet-hour delivery acceptance.
- Clean skill-install verification and PRD HG-5 security/name-clearance checks.

## Limits to explain to beta users

Only actively invited verified-email accounts can use the hosted beta. Export and confirmed deletion remain available after invitation revocation.
Legacy anonymous-profile recovery requires the original browser capability; ambiguous profiles are preserved, not silently merged.
No chat transcripts are saved. Owner approval for the current beta hobby packet was recorded on 2026-12-13.
Provider backups and browser offline copies have deletion limits explained in [privacy](../privacy.md).

See [deployment handover](DEPLOYMENT-2026-12-12.md) and [local implementation evidence](INVITE-BETA-2026-12-12.md).
