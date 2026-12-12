# Review of merged PR #3

Reviewed commit dd0b0e2 against its parent and the owner's accepted chat decisions.
Diff: `git diff dd0b0e2^ dd0b0e2 -- AGENTS.md README.md docs/PRD.md docs/architecture.md`.
Standards and specification passes were performed separately by the same reviewer, not independently delegated.
Standards sources: AGENTS.md, CONTRIBUTING.md and PRD section 15.

## Standards

1. **Conflicting publication rules.** PRD section 15 said "Never push" while AGENTS requested PRs. It also retained an unresolved human DCO identity.
   The owner already resolved both in chat. This branch records that authority; merges and spend remain excluded.
2. **Conflicting build order.** AGENTS said "Telegram first" while D32 explicitly orders core, hosted web, Telegram and skill.
   The branch now aligns AGENTS with D32. Existing skill work is preserved, not prioritized over the hosted product.

Standards: two documentation conflicts; publication authority was the highest-impact conflict. Both are reconciled on this branch.

## Spec

1. **Region proposal contradicts a decision.** DP5 proposed Canada after the owner confirmed US East.
   Keep US East and record the direct decision. Do not ask for the same choice again.
2. **Proposed paid scope is sometimes treated as final.** DP2 and DP7 are undecided, but sections 7.2–7.3 describe paid-only pushes and email accounts as established flow.
   Existing anonymous-first auth is not recoverable account auth. Entitlements, account linking and billing remain implementation gaps.
3. **Free beta and paid launch gates are inconsistent.** M12 explicitly says "No payments yet" and requires HG-1–HG-3.
   Section 14.2 says every listed gate closes before any hosted service, which includes HG-6 billing setup.
   Recommend applying HG-6 before payments, while retaining safety/data gates for real-data beta. Owner clarification is pending.
4. **Paid plan and hard budget are not established facts.** DP5 is a proposal, while architecture section 20 requires Professional before family data.
   Confirm the policy before upgrading. The $25 seat allowance excludes variable usage; the $100 cap is not technically guaranteed.
   Official pricing confirms Professional's seat price and daily backups, but does not by itself establish a Free-plan commercial-use prohibition.

Spec: four unresolved proposal/policy inconsistencies; billing-scope ambiguity has the largest execution impact.

## Additional engineering constraints

- Core decisions and the Convex direction fit the current implementation. No backend rewrite is needed.
- The specified shared Store contract is incomplete: Convex currently calls the same transition directly rather than through a Store adapter.
- "No message sent twice" is stronger than remote delivery can guarantee after a lost acknowledgement.
  Require idempotent state transitions, bounded retry and honest duplicate-delivery semantics instead of claiming exactly-once Telegram transport.
- ADR number 0014 is already anonymous auth in PR #2, while v1.4 assigns 0014 to billing. Preserve the existing ADR and add the next number for billing.
- Scope cancellation to Joyslip. D30 is not evidence that the whole company's Supabase bill was cancelled or authorization to delete other products.
- Keep HG-1–HG-3, payment-specific HG-6 and explicit release authority separate. A general budget is not upgrade permission.

## Recommendation

Build hosted web, then hosted Telegram and the paid-account path. Preserve the skill as a secondary channel.
Start with a free invite-only beta if the owner agrees. Prove usage and retention before activating payments.
Keep models, remote MCP directories and paid acquisition out of this beta's critical path.

Sources checked 2026-12-06:
- https://www.convex.dev/pricing
- https://docs.convex.dev/production/regions
