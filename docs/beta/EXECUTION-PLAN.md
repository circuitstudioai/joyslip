# Execution plan: PRD v1.4

Source: merged PR #3, dd0b0e2, reviewed 2026-12-06.
This plan replaces skill-first sequencing. It does not declare the milestones complete.

## Priority and evidence

| Order | Work | Current evidence and next acceptance |
| --- | --- | --- |
| 1 | M0–M9 core and store parity | Working core, SQLite/MCP and Convex identity tests. Convex Store adapter and shared isolation/rollback/read-only/deletion contract added on 2026-12-12. License checks and missing ADRs remain. |
| 2 | M10–M12 hosted web | Branded web, PWA and local real-backend journeys exist. Quiet-hour editing and dedicated memory-only `/demo` routing are implemented; current acceptance is in INVITE-BETA-2026-12-12.md. Hosted deployment and measured usage remain gated. |
| 3 | M13–M15 Telegram | Reference bot, webhook, pairing and cron are implemented locally. Add a centralized entitlement seam. Live provider acceptance waits for the owner's bot. |
| 4 | M16–M17 durable accounts and revenue | Free invite-only beta and email-link recovery approved 2026-12-10. Recoverable accounts, operator grants and anonymous-profile transfer are implemented locally. Payments, revenue counts and paid entitlements are deferred, not implemented. |
| 5 | M18–M21 skill distribution | Preserve the existing instructions-only skill and MCP. Clean host installs and bundles remain unverified. These do not lead the hosted delivery path. |
| 6 | M22–M24 release readiness | Thirty draft hobbies and ten series exist. Safety review, opt-in metrics, supply-chain gaps and launch documentation remain. No release tag is authorized. |

## Next implementation slices

1. Prove SQLite/Convex parity through the shared Store contract. Keep auth and physical deletion provider-specific.
2. Close web settings and demo gaps without adding a sign-up wall.
3. Add entitlement configuration in the shared core, default-denied for hosted pushes without an eligible plan or explicit beta grant.
4. Test grants, cancellation, late billing events, duplicate events and lapse notices. Never stop export, deletion or free web access.
5. After sign-in approval, upgrade anonymous identities to recoverable accounts without orphaning cards or notes.
6. After billing choices, implement provider-hosted checkout and signed event ingestion. Card data must never reach our storage.
7. Run real hosted acceptance only when the relevant provisioning and review gates close.

Owner approved free beta grants and email-link sign-in on 2026-12-10. Paid entitlements and billing still require separate product decisions before activation.
No provider, currency, price, trial length or charge is selected by this plan.
No billing UI belongs on hobby cards, in Telegram or in MCP outputs.

## Confirmed owner choices

- All three surfaces remain in scope. Hosted web and hosted Telegram are primary.
- Convex is the hosted backend. SQLite remains local.
- Region is US East, not the Canada proposal in the incoming PRD.
- Branch and PR publication is approved, using CONTRIBUTING's organization sign-off.
- Free invite-only beta, email-link recovery and existing plans were approved on 2026-12-10.
- Owner explicitly authorized merge/deployment on 2026-12-12; PR #2 merged and the production backend deployed. No paid upgrade is authorized.
- The owner will create the dedicated Telegram bot.

## Decisions still needed

- Resolved: free invite-only beta first; payments deferred.
- DP1–DP4 remain deferred paid-launch decisions, not prerequisites for this approved free beta.
- DP5: stay on existing plans; no upgrades. Backup/recovery limits still need the owner’s hosted-data review.
- DP7 resolved: Resend email links. Local implementation exists; real delivery and hosted acceptance remain unverified.
- HG-1 and HG-2: Abhishek instructed both reviews be considered done on 2026-12-13 (message 8178). Owner approval is recorded in REVIEW-CHECKLIST.md; no further review form is needed.
- The owner approved a free beta without billing. HG-6 payment checks apply before payment activation; no charge or checkout is enabled.

## Release evidence

Use VALIDATION.md and TEST-RECEIPTS.md without conflating CI with hosted acceptance.
PR #2 merged at `2b24114`; check each follow-up candidate head separately. Hosted runbook: `docs/hosted-demo.md`.
Local backend timeout flakiness remains recorded; production timing is unproved.
The $100 budget is a planning cap, not a verified provider-enforced hard limit.
