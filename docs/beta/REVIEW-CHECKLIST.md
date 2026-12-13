# Beta review packet

The implementation is a draft, not approval of its own release.
The owner approved US East and publication of branches/PRs on 2026-12-06.

## Named hobby-safety reviewer (PRD HG-1)

Review the [30-entry hobby review sheet](HOBBY-SAFETY-REVIEW.md), the source content/hobbies files and the generated first-session steps.
Check age bands, household filters, supervision, materials and free-cost claims.
Record reviewer, date, findings and disposition here before release.
Reviewer: Abhishek (accepted 2026-12-10). Owner approved/completed this review on 2026-12-13 in Development topic message 8178. The approval covers the current 30-entry launch packet. No itemized findings or requested changes were supplied.

## Hosted-data reviewer (PRD HG-2)

Review docs/privacy.md, schema.ts, identity.ts, accounts.ts, auth.ts, and email recovery.
Confirm US East, adult use, age-band-only child fields, retention and consent wording.
Check provider retention/backups, deletion limits, Telegram metadata and access recovery.
Commission the review required by the PRD; do not substitute automated tests for it.
Reviewer: Abhishek (accepted 2026-12-10). Owner approved/completed this review on 2026-12-13 in Development topic message 8178. No requested changes were supplied. Live technical acceptance remains separate; no hosted beta release is claimed.

## Technical release acceptance

- Run exact-head checks and security scan before merge.
- Verify real hosted invited email sign-in, recovery, refresh, revocation, logout and physical deletion.
- Configure a dedicated bot privately, exact webhook URL and secret header.
- Verify pairing, ordinary chat discard, consent, /stop and scheduled quiet-hour delivery.
- Prove provider-failure retry behaviour; acknowledgement loss can produce a duplicate reply but must not repeat the core action.
- Verify clean skill installs in OpenClaw, Hermes and nanobot. Unverified until recorded.
- Complete PRD HG-5 security and name clearance.
- Obtain the owner's explicit merge and Production deployment go.


## Owner review response

For hobby safety, review `content/hobbies/` (30 entries) and record:
- Age bands and supervision requirements are correct.
- Materials, first-session steps and risk warnings are appropriate.
- Any changes needed, by hobby filename; or an explicit approval with date.

For hosted data, review `docs/privacy.md` and record:
- Adult-only onboarding and child age bands, never child names/photos.
- Explicit-save notes and Telegram chat identifiers are acceptable.
- US East storage and existing-plan backup/recovery limitations are understood.
- Email delivery through Resend, invitation retention and recovery expiry are acceptable.
- Export, deletion, browser offline copies and provider-backup limits are explained.
- Any changes needed; or an explicit approval with date.

A named reviewer is not a completed review. Automated test results do not replace either approval.

## Approval record — 2026-12-13

Abhishek instructed the agent to consider both requested reviews done (Development topic, message 8178). HG-1 and HG-2 are recorded as owner-approved for the current beta scope. This records the owner’s disposition; it does not invent an external audit, per-entry findings, provider certification or live email evidence. No additional review form is required. Technical acceptance and separate PR merge authority remain unchanged.
