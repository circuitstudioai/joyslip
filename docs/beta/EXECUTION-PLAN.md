# Execution plan: PRD v1.4

Source: merged PR #3, dd0b0e2, reviewed 2026-12-06.
This plan replaces skill-first sequencing. It does not declare the milestones complete.

## Priority and evidence

| Order | Work | Current evidence and next acceptance |
| --- | --- | --- |
| 1 | M0–M9 core and store parity | Working core, SQLite/MCP and Convex identity tests. Add an actual Convex Store adapter and shared contract suite. Complete lint, license checks and missing ADRs. |
| 2 | M10–M12 hosted web | Branded web, PWA and local real-backend journeys exist. Quiet-hour editing and dedicated no-data demo routing need acceptance. Hosted deployment and measured usage remain gated. |
| 3 | M13–M15 Telegram | Reference bot, webhook, pairing and cron are implemented locally. Add a centralized entitlement seam. Live provider acceptance waits for the owner's bot. |
| 4 | M16–M17 durable accounts and revenue | Not implemented. Confirm free beta versus paid beta first. DP1–DP4 and DP7 remain proposals. Add account linking without losing anonymous cards. |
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

Slices 3–6 require confirmed product rules before feature activation.
No provider, currency, price, trial length or charge is selected by this plan.
No billing UI belongs on hobby cards, in Telegram or in MCP outputs.

## Confirmed owner choices

- All three surfaces remain in scope. Hosted web and hosted Telegram are primary.
- Convex is the hosted backend. SQLite remains local.
- Region is US East, not the Canada proposal in the incoming PRD.
- Branch and PR publication is approved, using CONTRIBUTING's organization sign-off.
- No paid upgrade, main-branch merge or Production deployment approval is inferred.
- The owner will create the dedicated Telegram bot.

## Decisions still needed

- Free invite-only beta first, or payment-enabled beta immediately.
- DP1–DP4: price, paid scope, trial, billing provider/currency/tax setup.
- DP5: hosting plan and backup policy. Convex data acceptance does not itself authorize a paid upgrade.
- DP7: durable account sign-in. Anonymous first card already works; email account recovery does not exist yet.
- Named safety reviewer and hosted-data reviewer from HG-1 and HG-2.
- Whether HG-6 applies only before payments, or also blocks a free beta. Sections 14.2 and M12 need reconciliation.

## Release evidence

Use VALIDATION.md and TEST-RECEIPTS.md without conflating CI with hosted acceptance.
PR #2's earlier green head predates this document integration. Check the updated head separately.
Local backend timeout flakiness remains recorded; production timing is unproved.
The $100 budget is a planning cap, not a verified provider-enforced hard limit.
