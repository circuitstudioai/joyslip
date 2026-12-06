# Beta review packet

The implementation is a draft, not approval of its own release.
The owner approved US East and publication of branches/PRs on 2026-12-06.

## Named hobby-safety reviewer (PRD HG-1)

Review all 30 files in content/hobbies and the generated first-session steps.
Check age bands, household filters, supervision, materials and free-cost claims.
Record reviewer, date, findings and disposition here before release.
Status: reviewer pending owner input; every hobby remains draft.

## Hosted-data reviewer (PRD HG-2)

Review docs/privacy.md, schema.ts, identity.ts, and anonymous-first credentials.
Confirm US East, adult use, age-band-only child fields, retention and consent wording.
Check provider retention/backups, deletion limits, Telegram metadata and access recovery.
Commission the review required by the PRD; do not substitute automated tests for it.
Status: owner/reviewer pending. No hosted beta released.

## Technical release acceptance

- Run exact-head checks and security scan before merge.
- Verify real hosted anonymous sign-in, refresh, logout and physical deletion.
- Configure a dedicated bot privately, exact webhook URL and secret header.
- Verify pairing, ordinary chat discard, consent, /stop and scheduled quiet-hour delivery.
- Prove provider-failure retry behaviour; acknowledgement loss can produce a duplicate reply but must not repeat the core action.
- Verify clean skill installs in OpenClaw, Hermes and nanobot. Unverified until recorded.
- Complete PRD HG-5 security and name clearance.
- Obtain the owner's explicit merge and Production deployment go.
