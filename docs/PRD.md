# Joyslip: Product Requirements Document (PRD)

## Owner execution clarifications — 2026-12-06

The owner approved all three beta surfaces and Convex data storage in chat.
He selected US East and approved publishing implementation branches and PRs with the documented organization sign-off.
Those decisions supersede the Canada proposal and the earlier no-push default.
Other DP1 to DP7 proposals remain undecided, including paid-plan upgrades and durable account sign-in.
No merge, Production deployment or spend permission is inferred.
See `docs/beta/EXECUTION-PLAN.md` for the v1.4 implementation gap map.

- Version: **1.4 FINAL for build** (2026-12-06, America/Toronto)
- Owner: Product agent, Circuit Studio AI Inc.
- Task: YT-3, Phase 2 (final). v1.4 is JOY-PRD-2 with STACK-2 folded in.
- Builder: OpenClaw (an AI coding agent). This doc is written so it can build without asking questions.
- Status: Decisions D1 to D33 in section 3.1 are final. **Public-repo go given 5 Dec 2026, 09:09 ET.** Abhishek approved JOY-PRD-2 and STACK-2 on 6 Dec 2026. The price and the paid-tier scope are **proposals, not decisions** (section 3.4). No production deploy and no paid upgrades or spend without a later explicit go. The hosted launch is now the main v0.1 product, so the gates in section 14 sit on the revenue path.
- Companion: `product/mvp-scope.md`. Inputs: `research/market-research.md` (cited as "YT-1 §n" and "YT-1b §n"), `architecture/architecture.md` ("YT-2 §n"), `design/` ("YT-4"), including `DESIGN-HANDOFF.md`, `style-spec.md`, `critique.md` and `ASSETS-LICENSE.md`.
- **Name:** The product is **Joyslip**. The public repo is `circuitstudioai/joyslip`. The package and skill slug is `joyslip`. Tools use the prefix `joyslip_*`. User-facing copy uses "Joyslip". The string `your-turn` is used only for the old private repo `circuitstudioai/your-turn`.

## Changelog

### v1.4 execution reconciliation (2026-12-06)

The implementation branch now includes merged PR #3, without replacing its revenue-first direction.
US East and publication authority retain the owner's direct chat decisions.
Billing, account and release dependencies are mapped in `docs/beta/EXECUTION-PLAN.md`.
Unresolved proposal conflicts are recorded in `docs/beta/PRD-1.4-REVIEW.md`.

### v1.4 FINAL (2026-12-06)

Abhishek approved JOY-PRD-2, with STACK-2 folded in. His goal, in his words: "Our goal should be able to get revenue fastest which I believe comes from non dev parents launch."

**What changed**
- The primary goal is the fastest revenue, from non-developer parents (persona P2 "Sam"). The Dev-Parent (P1) is now the secondary persona (D26, D27).
- v0.1 now ships two main products: the hosted web app (Direction A, "Sunday Card") and the hosted Telegram weekly buddy. It adds the earliest viable paid tier, sold on our own site (D28).
- The self-host Telegram bot and the skill stay in v0.1 as secondary channels on the same core. The Claude and ChatGPT remote MCP server stays later (D28).
- Convex is the backend for every hosted part and replaces Postgres. SQLite stays for self-host and the skill, behind the same `Store` interface. Supabase Pro is cancelled. The $100 a month cap stays (D29, D30, D31).
- Milestones are renumbered to M0 to M31, in this build order: core, hosted web, Telegram, skill, then launch (D32). Older changelog entries below keep the v1.3 numbering.
- New: revenue metrics and acquisition channels for non-developer parents (section 16). Also stories US-B6 to US-B9, gate HG-6, and risks R16 to R19.
- New: proposed decisions DP1 to DP7 for Abhishek (section 3.4).

**Kept as is (D33):** one shared core and tool layer. No logic in surfaces. No sign-up wall before the first card. No billing inside assistants.

**Not decided yet:** the price (about $5 a month is an estimate) and the paid-tier scope. Section 3.4 proposes defaults. Nothing else in scope changed. Gate HG-6 and the lapse notice (US-B7) are added because the paid tier cannot take payment without them.

**Convex facts used.** Pricing page https://www.convex.dev/pricing, fetched 2026-12-06. The page shows no "last updated" date, so re-check at provisioning. Regions: https://docs.convex.dev/production/regions. Crons: https://docs.convex.dev/scheduling/cron-jobs. HTTP actions: https://docs.convex.dev/functions/http-actions. All fetched 2026-12-06.

### v1.3 FINAL (2026-12-05, 09:09 ET)

Abhishek decided, via Chief of Staff: the product is **Joyslip**. The public repo is `circuitstudioai/joyslip`. The slug is `joyslip`. Tools use the prefix `joyslip_*` (D22, D23).

The landing headline is "One small, joyful thing to try this week." That wording is a Product decision (D24). The subhead stays "One small hobby try a week, fitted to your time. Skip any week. Nothing to make up."

Hobby text under `content/` is Apache-2.0 as well (D25). There is one `LICENSE` for code, assets and content. A3 is closed.

The name item is closed. YT-6 found no exact CIPO or Trademarkia slug hit for Joyslip, but that was not a full clearance. Abhishek still does a quick trademark check before public launch (section 19).

### v1.2 FINAL (2026-12-05, 08:55 ET)

Abhishek decided, via Chief of Staff, that **images and other assets use Apache-2.0**, the same licence as the code (D21). The earlier separate-licence proposal for assets is dropped.

Higgsfield terms were re-read from https://higgsfield.ai/terms (last updated 23 October 2026; fetched 5 December 2026). Required notices for Higgsfield Outputs stay in `NOTICE` and `design/ASSETS-LICENSE.md`: no third-party training (§5.2(iv)); do not present the images as human-made (§5.2(xi), §11.7); disclose AI generation where law requires, and do not strip provenance marks (§5.5, §6.4).

A public "Generated with Higgsfield" credit is not clearly required by the Terms themselves. §11.8 requires attribution only where Higgsfield's docs or brand guidelines say so. Circuit Dev will verify that (section 19).

The product name was still open. Market Research was ideating names under YT-6. A display-name placeholder was still in use.

M0 and the open items are updated. The asset-licence item is removed from Abhishek's list.

### v1.1 FINAL (2026-12-05, after the YT-4 Phase 2 handoff)

Reconciled with `design/DESIGN-HANDOFF.md`, `style-spec.md` and `critique.md`. v1.0 is archived at `product/archive/PRD-v1.0-2026-12-05.md`.

**Designer flags fixed**
- Remaining MIT or AGPL wording for our licence is gone. The code licence is Apache-2.0 with DCO. `grammY`'s own MIT licence is unchanged.
- User-facing copy no longer uses the banned word that names a run of weeks. Approved line: "Skip any week. Nothing to make up."
- Card buttons are **I'm in**, **Swap it**, and **Not this week**. Labels are 20 characters or fewer. "That's allowed" is removed.
- Section 10.2 tokens now match `style-spec.md`: kiln is the primary fill, ink outlines sit on every fill, and clay is art only.
- Fonts are self-hosted with `next/font/local` (PR-8). No Google CDN. This is in the web requirements and in M27.
- Section 8.5 is the single cadence source. The four messages are the card, an optional reminder, the check-in, and at most one follow-up.
- `/pause` offers 1, 2 or 4 weeks, on the bot and on the web (US-H4 and US-T4).
- Quiet hours are 21:00 to 08:00 everywhere.

**New Product decisions** (section 3, 2026-12-05, source Product): D15 to D20, and D12 updated.

**Closed open items:** D12 (OpenTable agreement). PR #1 is merged. The old Vercel site stays as is until Circuit Dev archives the old repo.

**New open items for Abhishek:** the product name, and the asset licence (Designer's recommendation in section 19).

### v1.0 FINAL (2026-12-05, after Abhishek's decisions relayed at 08:32 ET)

**Decisions recorded** (section 3, each with date and source): Direction A "Sunday Card". Apache-2.0 plus DCO (replaces MIT or AGPL). Fresh public repo. Copyright Circuit Studio AI Inc. `SECURITY.md` contact `contact@circuitstudio.ca`. Telegram first. Hosting budget capped at $100 a month.

**Architecture folded in (YT-2 landed, all PENDING YT-2 tags resolved).** Changes from the 08:15 draft:
- The core is **TypeScript**, not Python. It is one MCP server from the start. The skill, Telegram bot, remote server and hosted web all call the same tool layer (section 6).
- The skill is a **`SKILL.md` with no scripts**. It calls the MCP tools. Per-host adapters are copy-paste config snippets (YT-2 §4, §8.2).
- Storage is **SQLite** (local skill, single-family bot) and **Postgres** (hosted), behind one `Store` interface with contract tests. A spike is the first build task (YT-2 §5.2, Q10).
- Repo layout is a monorepo: `packages/core`, `store-sqlite`, `store-postgres`, `llm`, `mcp`; `apps/bot`, `apps/web`; `skill/`; `content/` (YT-2 §13.3).
- Hosting policy: no real family data on free tiers. Vercel Hobby, Gemini free tier and Supabase Free are ruled out for family data. Hosted runs on paid plans inside the $100 cap (YT-2 §9, §11).
- Self-host skill users never need Docker or Postgres.

**Hybrid MCP plan applied (YT-1b).** This was requested at 08:23 and is now fully in the PRD:
- Phase 1 (launch): OSS skill plus Telegram reference bot.
- Phase 2a: one remote MCP server with OAuth, listed in the Claude directory.
- Phase 2b: a ChatGPT app with a local-listings tool.
- Subscriptions are sold only on our own site, with sign-in. No pricing, upgrade or purchase text appears in any assistant app.
- Memory holds only what users explicitly save (Claude directory policy 1.G, YT-1b §2). Check-in free-text notes are no longer stored. Saved notes need an explicit save.

**Other changes**
- Milestones renumbered M0 to M30 (section 17), with M0 adding `LICENSE`, `NOTICE`, `TRADEMARK.md`, `SECURITY.md` and a DCO check.
- New section 14: hosting budget ($100 a month) and **hosted launch gates**. Two are blocking: a named hobby safety reviewer, and a legal review of children's data.
- Metrics keep YT-1's targets: 2,000 stars and 300 weekly active buddies at six months. Skill installs per host use measurable proxies.
- The IP check (old assumption A6) is dropped. YT-2 §2.2 C10 reports that Abhishek confirmed his employment agreement allows external projects. Product has not seen that confirmation directly.
- Dropped for good: Python stdlib-only core, plain-file store as the primary store, per-host script zips, `legacy/` Next.js app as a base (kept only as a reference snapshot).

### v0.2 (2026-12-05, 08:15)
Pivot to skill, Telegram bot and hosted version. Python core draft. Archived at `product/archive/PRD-v0.2-2026-12-05.md`.

### v0.1 (2026-12-05)
Standalone Next.js plus Postgres agent. Superseded.

## How to read this doc

- **MUST / SHOULD / LATER** are defined in section 2.3.
- "(estimate)" is Product's judgment. "(target)" comes from YT-1. No new market figure is invented.
- Items that are truly open are in section 19, grouped by owner. Two are **blocking** (section 14.2). Since v1.4 they gate the main launch. Proposed decisions for Abhishek are in section 3.4.
- There are no PENDING tags left. A dependency that still needs a person is named in section 19.

## Input status (re-checked 2026-12-05)

| Input | Status | Used in |
| --- | --- | --- |
| YT-1 and YT-1b market research | Landed, read in full | Verdict, metrics, channels, hybrid plan |
| YT-2 architecture (`architecture.md`, 732 lines) | Landed, read in full | Section 6, 12, 13, 14 and the build plan |
| YT-4 design (`directions.md`, `research.md`, `estimate.md`, mocks) | Landed. Direction A chosen | Section 7, 10 |
| YT-4 Phase 2 (`DESIGN-HANDOFF.md`, `style-spec.md`, `critique.md`, `ASSETS-LICENSE.md`, `screens/`) | Landed 2026-12-05 | Section 7, 10, M10 and M11 |
| agentskills.io specification | Read 2026-12-05 | Section 6.5 |
| Convex pricing page, regions, cron and HTTP-action docs (STACK-2) | Read 2026-12-06 | Sections 3.3, 6, 14 |
| v1 repo | Read in Phase 1 | Reuse list in `mvp-scope.md` |

---

## 1. Overview

### 1.1 Product in one paragraph

Joyslip is a no-guilt weekly hobby buddy, built first for busy non-developer parents. Each week it deals one small hobby try, fitted to the person's free time, budget and household. After the try it checks in kindly. If the person skips, it shrinks the step. Skip any week. Nothing to make up. There are no scores or guilt. Parents use it first as a hosted web app and as a hosted Telegram weekly buddy, with a paid tier on our own site. The code is open source. Developers can also run a Telegram bot themselves or install a skill into an agent they already run. Claude and ChatGPT come later.

### 1.2 Problem and evidence

All figures come from YT-1 unless marked.

- In Q3 2024, 46.8% of Canadians aged 25 to 54 rated free-time satisfaction low (YT-1 §2.1, Statistics Canada).
- In 2024, US adults with a child under 6 had 3.0 hours of leisure a day. Those with no child under 18 had 4.5 (YT-1 §2.1, BLS).
- Parents ask on Reddit whether it is normal to have no hobbies with young kids (YT-1 §2.1).
- There is no official market size for an AI hobby buddy. YT-1 does not compute a TAM (YT-1 §2.3).
- Chat coaching is a commodity. The moat is the no-guilt weekly method, household context and local tries (YT-1 §1 finding 3).

### 1.3 Why a skill and a shared core

- Personal agents dominate GitHub attention. OpenClaw has 395,660 stars and Hermes Agent 268,452 (YT-1 §1 finding 1, 5 Dec 2026).
- Skills are the fastest-growing layer of that ecosystem (YT-1 §1 finding 2).
- A new standalone agent would fight those incumbents. YT-1 says to ride their installed bases (YT-1 §3.3, pattern 1).
- **A skill is instructions, not guarantees.** The shrink rule, the weekly cap and deletion must be code. So the skill calls an MCP server that holds the logic (YT-2 §3.2).
- Most parents will not self-host. So the hosted path is the main product. The skill and self-host bot are secondary channels on the same core (D28, YT-2 §3.2, YT-1b §5).
- YT-1 verdict: pivot, 64% confidence (YT-1's judgment). YT-1b raises it to 66% for the hybrid framing.

### 1.4 The hybrid plan (YT-1b)

- No platform lets us sell a subscription inside its app store. ChatGPT bans digital goods outright. Claude and Gemini publish no payment or revenue-share program (YT-1b answer).
- So the platforms are free distribution. Money comes from our own site, where subscribers sign in (YT-1b §6).
- Order (v1.4, D28): hosted web and the hosted Telegram buddy first, with a paid tier. The self-host bot and the skill follow in v0.1. Then one remote MCP server with OAuth, kept optional for the open core, and a Claude directory submission. Then a ChatGPT app with a local-listings tool ChatGPT cannot do alone. Treat Gemini as later (YT-1b §6).
- Reach claims: ChatGPT has 1.2 billion weekly users and the Gemini app 1 billion monthly users (YT-1b §1, §3). Weak discovery for unknown brands is a known risk (YT-1b §1, press).
- The planning price is about $5 a month. That is YT-1b's estimate, not a quote.

### 1.5 Revenue-first plan (v1.4)

- **Goal (D26):** the fastest revenue. Abhishek believes it comes from launching to non-developer parents.
- **Who pays first (D27):** P2 "Sam", the busy non-developer parent. Toronto and the GTA are the first market (YT-1 §2.2).
- **What they get free:** the hosted web app, with a first card and no account. That is the proof of value.
- **What they pay for (proposed, DP2):** the hosted Telegram weekly buddy, about $5 a month (estimate, YT-1b §5), sold on our own site.
- **Why this order:** the buddy needs no install, and the web app needs no sign-up. Open source and the skill add trust and reach, but they do not block the first dollar.
- **Backend (D29):** Convex runs every hosted part. This removes a separate database, a separate scheduler and a separate webhook host.
- **Gates:** HG-1, HG-2, HG-3 and the new HG-6 now block the main launch (section 14.2). Starting them early is the fastest way to the first dollar.

### 1.6 Naming

- The product is **Joyslip** (D22). The public repo is `circuitstudioai/joyslip`. The package and skill slug is `joyslip`. Tools use `joyslip_*` (D23).
- The old private repo stays `circuitstudioai/your-turn`.
- YT-6 (`research/name-ideas.md`) ran a preliminary check on Joyslip. A quick trademark check before public launch remains open (section 19).

---

## 2. Goals, non-goals and priority terms

### 2.1 Goals

1. **G0 Fastest revenue (primary, D26).** Get the first paying non-developer parents as fast as safely possible. Measured in section 16.1.
2. **G1 Fast first value.** A new user sees a fitted first card within 2 minutes of starting, on every surface, with no account.
3. **G2 Easy to install.** A developer installs the skill in one documented step and reaches a first card in 10 minutes or less (estimate). Secondary to G0.
4. **G3 No-guilt weekly habit.** A user can skip any week and feel welcome. Retention is measured. Skips are never penalized.
5. **G4 Trust by design.** The server stores only what the user explicitly gives or saves. Kids are age bands only. Everything stored is visible, exportable and deletable.
6. **G5 Easy to contribute.** Hobbies and Seasons are Markdown files. Non-coders can add one with a pull request.
7. **G6 Organic adoption (secondary).** 2,000 GitHub stars and 300 weekly active buddies in six months (target, YT-1 §5). This serves the dev-parent persona and trust.
8. **G7 Cheap to run.** Hosted pieces stay inside a $100 monthly cap. Model use is capped.

### 2.2 Non-goals

- A new standalone agent framework or harness.
- A general-purpose chat assistant. Free text maps to a few fixed intents.
- WhatsApp, iMessage and SMS channels (YT-1 §2.6, YT-2 §6).
- Points, badges, leaderboards, a tally of consecutive weeks, or any guilt mechanic.
- Partner sharing and a "You two" mode (D16). These sit on the Later backlog.
- Social feed, public profiles, user-to-user chat.
- Bookings, payments or a marketplace inside the product. Subscriptions are sold only on our own site.
- In-app purchases, price text or upgrade prompts inside Claude, ChatGPT or any assistant app.
- Storing or inferring from conversation content. Reading a host's or assistant's memory.
- Scraping local event sites without a terms review.
- Medical, therapy or developmental advice.
- Kids' accounts, names, birthdays or photos.
- Productivity or goal-setting features.
- Native iOS and Android apps.
- Ads or data sales.
- Host plugins. Only `SKILL.md` plus MCP are used (YT-2 §3.2).

### 2.3 Priority terms

- **MUST:** ships in v0.1. That is the core, the hosted web app, the hosted Telegram weekly buddy and the paid tier. It also covers the self-host bot, the MCP stdio server and the skill.
- **SHOULD:** ships in Phase 2 (v0.2 Claude, v0.3 ChatGPT and listings).
- **LATER:** the model wording layer and anything beyond.


---

## 3. Decisions, assumptions and budget

### 3.1 Decisions (final)

Dates are America/Toronto. "CoS" is Chief of Staff, who relays Abhishek's decisions.

| ID | Decision | Date and time | Source |
| --- | --- | --- | --- |
| D1 | Visual direction is **Direction A, "Sunday Card"** | 2026-12-05 08:32 | Abhishek, via CoS |
| D2 | Licence is **Apache-2.0 for code, with DCO sign-off**. This replaces the MIT or AGPL-3.0 option. M0 adds `LICENSE`, `NOTICE` and a DCO sign-off check | 2026-12-05 08:32 | Abhishek, via CoS |
| D3 | A **fresh public repo**, not opening the existing `circuitstudioai/your-turn`. The old repo stays private and is archived | 2026-12-05 08:32 | Abhishek, via CoS |
| D4 | Copyright holder is **Circuit Studio AI Inc.** | 2026-12-05 08:32 | Abhishek, via CoS |
| D5 | `SECURITY.md` contact is **contact@circuitstudio.ca** | 2026-12-05 08:32 | Abhishek, via CoS |
| D6 | **Telegram is the first chat channel.** No WhatsApp at launch | 2026-12-05 08:32 (first set at 08:11, confirmed 08:15) | Abhishek, via CoS. Supported by YT-1 §1 finding 4 |
| D7 | **Hosting budget is capped at $100 a month** (all hosted services combined). It replaces "free tiers only" | 2026-12-05 08:33 | CoS message to Product |
| D8 | Product shape is the pivot: portable core, skill for OpenClaw, Hermes Agent and nanobot, Telegram reference bot, hosted version. Not a new standalone agent | 2026-12-05 08:15 | CoS, from YT-1 verdict |
| D9 | Hybrid plan: Phase 1 skill and bot. Phase 2a remote MCP with OAuth in the Claude directory. Phase 2b ChatGPT app with a local-listings tool. Subscriptions only on our own site. The core is one MCP server from the start. **Order amended by D28 (v1.4):** hosted web and hosted Telegram come first. | 2026-12-05 08:23 | CoS, from YT-1b |
| D10 | Memory holds only what users explicitly save | 2026-12-05 08:23 | CoS, from Claude policy 1.G in YT-1b §2 |
| D11 | Targets: 2,000 GitHub stars and 300 weekly active buddies in six months. **Secondary since D26 (v1.4).** The revenue metrics in section 16.1 come first. | 2026-12-05 08:15 | CoS, from YT-1 §5 |
| D12 | The IP check is dropped. Abhishek confirmed his OpenTable agreement allows external projects | 2026-12-05 | Abhishek. Closes the earlier caveat that Product had not seen the original |
| D13 | Architecture: TypeScript core as one MCP server; SQLite and Postgres stores behind one interface; no agent framework; AI SDK core for model calls; grammY for Telegram; skill has no scripts. **Hosted store amended by D29 (v1.4):** Convex replaces Postgres. SQLite stays local. | 2026-12-05 08:23 | Circuit Dev (YT-2), adopted by Product |
| D14 | Parents first, but open to anyone, anywhere | 2026-12-05 08:11 | CoS default. Not re-stated in the 08:32 list. Treated as standing |
| D15 | The 3-button cap covers **card actions only**. Telegram onboarding pickers may show up to 8 hobby buttons | 2026-12-05 | Product, answering YT-4 handoff §8 Q1 |
| D16 | **Partner sharing is out of the MVP** and moves to the Later backlog | 2026-12-05 | Product, answering YT-4 handoff §8 Q2 |
| D17 | Kids' age bands, multi-select: **No kids**, **0-2**, **3-5**, **6-9**, **10-12**, **13+**. "No kids" is exclusive with the other bands | 2026-12-05 | Product, answering YT-4 handoff §8 Q3 |
| D18 | Keep the **optional, skippable nickname**. It is not asked before the first card. It lives in Settings | 2026-12-05 | Product, answering YT-4 handoff §8 Q4 |
| D19 | The first hosted web release is **tap-only**. Swipe is deferred, for accessibility and simplicity. (The Designer asked about "web v0.2"; hosted web was Phase 3 in v1.3.) **Update (v1.4):** hosted web now ships in v0.1 (D28), still tap-only. | 2026-12-05 | Product, answering YT-4 handoff §8 Q5 |
| D20 | The default card time is **Sunday 18:00 local**, and the user can change the day and time | 2026-12-05 | Product, answering YT-4 handoff §8 Q7 |
| D21 | Images and other assets are licensed **Apache-2.0**, the same as the code. This drops the earlier separate-licence proposal for assets. Higgsfield notices stay only where the terms require them | 2026-12-05 08:55 | Abhishek, via CoS |
| D22 | The product name is **Joyslip**. The public repo is **circuitstudioai/joyslip**. The package and skill slug is `joyslip`. User-facing copy uses "Joyslip" | 2026-12-05 09:09 | Abhishek, via CoS |
| D23 | Tool names use the prefix **`joyslip_*`**. The old working-title prefix is retired. There is no later rename task | 2026-12-05 09:09 | Abhishek, via CoS |
| D24 | The landing headline is **"One small, joyful thing to try this week."** The subhead stays "One small hobby try a week, fitted to your time. Skip any week. Nothing to make up." | 2026-12-05 09:09 | Product, with the Joyslip rename |
| D25 | Hobby content under `content/` is **Apache-2.0**, the same as the code and assets. There is one `LICENSE` for code, assets and content. This closes A3 | 2026-12-05 09:09 | Abhishek, via CoS |
| D26 | The primary goal is the **fastest revenue**, which Abhishek believes comes from a launch to non-developer parents | 2026-12-06 | Abhishek, via CoS (JOY-PRD-2) |
| D27 | **P2 "Sam", the non-developer parent, is the primary persona.** P1 "Dev-Parent" is secondary | 2026-12-06 | Abhishek, via CoS (JOY-PRD-2) |
| D28 | v0.1 ships **two main products**: the hosted web app (S4) and the hosted Telegram weekly buddy (S2b). It adds the earliest viable paid tier, sold on our own site. The self-host Telegram bot (S2) and the skill (S1) stay in v0.1 as secondary channels. Claude and ChatGPT remote MCP (S3) stay later | 2026-12-06 | Abhishek, via CoS (JOY-PRD-2) |
| D29 | **Convex is the backend for every hosted part** and replaces Postgres. Local SQLite stays for self-host and the skill, behind the same `Store` interface | 2026-12-06 | Abhishek, via CoS (STACK-2) |
| D30 | **Supabase Pro is cancelled.** No Supabase service is used | 2026-12-06 | Abhishek, via CoS (STACK-2) |
| D31 | The **$100 a month cap stays** (D7). Convex Free, Starter and Professional all fit under it (section 3.3). Real usage is not yet measured | 2026-12-06 | Product, checking STACK-2 against D7 |
| D32 | Milestones are **renumbered to match OpenClaw's build order**: core, then hosted web, then Telegram, then skill, all on Convex | 2026-12-06 | Abhishek, via CoS. Product renumbered |
| D33 | The core rules stay. One shared core and tool layer. No logic in surfaces. No sign-up wall before the first card. No billing inside assistants | 2026-12-06 | Abhishek, via CoS. Restates D9, D10 and section 6.1 |

D13 follows Circuit Dev's recommendations. Abhishek has not reviewed each one. Product adopts them because they are in Circuit Dev's remit. Item Q10 (two stores) is recommended with a spike.

### 3.2 Remaining assumptions

| ID | Assumption | Basis | Owner to confirm |
| --- | --- | --- | --- |
| A1 | ~~Release plan: v0.1.0 = core, MCP server, skill, Telegram bot; hosted web is Phase 3.~~ **Superseded in v1.4 by D28.** v0.1 = core, hosted web, hosted Telegram buddy with the paid tier, then the self-host bot and the skill. Next: v0.2 Claude, then v0.3 ChatGPT and listings | Superseded | Abhishek, CoS |
| A2 | ~~Keep the name and slug.~~ **Closed in v1.3 by D22.** The name is Joyslip | Superseded | — |
| A3 | ~~Hobby content had been proposed under a separate content licence.~~ **Closed in v1.3 by D25.** `content/` is Apache-2.0. One `LICENSE` covers code, assets and content | Superseded | — |
| A4 | Hosted launch uses the paid Gemini tier or no model. Never a free key | YT-2 §9.3 rules 1 and 4 | Abhishek, Circuit Dev |
| A5 | Library at v0.1.0: at least 30 hobbies, 10 with Seasons | YT-1 §4.5 ships 10 Seasons. Product trimmed the hobby count from YT-2's 40 | Product |
| A6 | Telemetry is opt-in and off by default. The skill and local MCP server make no network calls except a user-set model provider | Trust positioning | Abhishek |
| A7 | The marketing demo is a **no-data demo mode** (canned cards, nothing saved). The hosted web app itself stores a real anonymous profile, so HG-2 applies to it | YT-2 §7, Q8 recommendation, amended in v1.4 | Abhishek |
| A8 | ~~Billing provider and price are chosen later.~~ **Updated in v1.4.** The planning price is about $5 a month (estimate, YT-1b §5). Price, scope and provider are proposals DP1 to DP4 in section 3.4 | Not decided | Abhishek |
| A9 | Convex Free and Starter allow a company-owned commercial product. **Unverified.** The Convex terms page did not load when read on 2026-12-06 | Product check, not confirmed | Circuit Dev, Abhishek |
| A10 | `packages/core` can run inside Convex functions (Web-standard APIs only) and also in Node for SQLite. **Unverified.** The M2 spike tests it | Product judgment | Circuit Dev |
| A11 | Real Convex usage at launch fits the plan. **Not estimated here.** The M2 spike and M12 staging measure it | No usage data yet | Circuit Dev |

### 3.3 Hosting budget ($100 a month, D7)

The cap covers every hosted service combined. The builder never provisions or pays. A person does, after the gates in section 14. Supabase Pro is cancelled (D30).

Planning allocation (estimates, not quotes). Each real price must be checked at provisioning time.

| Line | Planning ceiling | Basis |
| --- | --- | --- |
| Web host for the Next.js app (paid plan) | $25 | YT-2 Q7 names Vercel Pro at $20 a month. Price not re-verified (estimate) |
| Convex (replaces Postgres) | $25 | Professional is $25 per developer per month (https://www.convex.dev/pricing, fetched 2026-12-06). One developer seat assumed |
| Model (paid Gemini key, optional) | $20 | YT-1 §2.6 estimates about $0.04 per user per month on Flash-Lite. 300 users is about $12 (estimate). A daily call cap enforces the ceiling |
| DNS, email, other | $10 | Estimate. Convex crons are part of the plan, so no external tick trigger is needed |
| **Subtotal** | **$80** | |
| Buffer | $20 | Overruns and price changes |
| **Cap** | **$100** | D7 |

**Convex plan fit (STACK-2).** Figures are from the Convex pricing page, fetched 2026-12-06.

| | Free and Starter | Professional |
| --- | --- | --- |
| Base price | $0 a month, pay as you go | $25 per developer per month |
| Function calls included | 1M, then $2.20 per extra 1M | 25M, then $2 per extra 1M |
| Action compute included | 20 GB-hours, then $0.33 per extra | 250 GB-hours |
| Database storage included | 0.5 GB, then $0.22 per GB | 50 GB |
| File storage included | 1 GB, then $0.033 per GB | 100 GB |
| Database I/O and egress included | 1 GB each, then $0.22 and $0.132 per GB | 50 GB each |
| Crons, Node actions, text and vector search | Included | Included |
| Daily backups, custom domains, log streaming, exception reporting, email support | Not included | Included |
| Concurrent sessions | 1,000 | 10,000 |

- **Fit:** both plans are inside the cap. Starter costs $0 before overage. Professional uses $25 of the $100. Two developer seats would cost $50 and need a stop-and-ask.
- **Region:** usage in a non-US region is billed at 1.3x the standard rate (https://docs.convex.dev/production/regions, fetched 2026-12-06). Canada (Central) is one of those regions.
- **Not estimated:** the real monthly usage. No usage data exists yet. The M2 spike and M12 staging measure it. If any line passes its ceiling, stop and ask.
- **Caution:** Starter has no daily backups. So Starter is for development, previews and the no-data demo. Real family data goes on Professional (proposal DP5).
- **Open:** whether Free and Starter may carry a commercial product is unverified (A9). Re-check the pricing page at provisioning, since it shows no update date.

Rules:
- Every hosted milestone (M12, M15, M17) must fit these lines. Each has a "Budget fit" line in its done criteria.
- App-level guards: `AI_DAILY_CALL_CAP`, `AI_ENABLED` kill switch, no free-tier keys on hosted.
- A person checks the monthly bills. A provider-side budget alert is set where the provider offers one.
- Subscription revenue and payment-processor fees are outside this cap.
- If a line would exceed its ceiling, stop and ask. Do not move money between lines without Abhishek's go.

### 3.4 Proposed decisions for Abhishek (not decided)

These are Product's proposals. Each needs Abhishek's answer. Builders must not treat them as final.

| ID | Question | Proposed default | Alternatives and effect |
| --- | --- | --- | --- |
| DP1 | Price | About $5 a month, billed monthly, cancel in one step (estimate, YT-1b §5) | Another price changes the break-even in section 16.1. An annual plan can come later |
| DP2 | Paid-tier scope | **Free:** the hosted web app (first card, swap, check-in, Shelf, settings) with no account. **Paid:** the hosted Telegram weekly buddy (card, reminder, check-in, one follow-up) plus an account that keeps the Shelf across devices. **Always free:** export, delete, pause, stop, and the tone and safety rules | Free web nudges give more reach and less reason to pay. Gating hobby content conflicts with open content (D25), so it is not proposed |
| DP3 | Trial | No trial. The free web app is the trial | A short Telegram trial lowers the barrier. Its length is Abhishek's call |
| DP4 | Billing provider, currency and tax | A standard hosted-checkout provider, chosen by Circuit Dev. Card data never touches us | Candidates and fees are not researched in this PRD. A human opens the account (HG-6) |
| DP5 | Convex plan and region | Starter for development and the no-data demo. Professional before any real family data. Region US East, `aws-us-east-1` (owner-confirmed in chat on 2026-12-06; replaces the Canada proposal) | The region cannot change after creation. Canada costs 1.3x on usage. HG-2 confirms the region |
| DP6 | Launch order | Launch the hosted product at M17, once the gates close. The skill work (M18 to M21) continues. The v0.1.0 open-source tag waits for M24 | One combined launch is simpler and delays the first dollar |
| DP7 | Account sign-in | Email link, no password. The account is created only after the first card. Circuit Dev confirms the library on Convex | A Telegram-only sign-in would avoid email, but it ties billing to one chat |

---

## 4. Personas

### P2 "Sam", the squeezed parent (primary persona, D27)

- Busy, non-technical parent aged 25 to 54 (YT-1 §2.2). Has 20 to 90 free minutes in a good week.
- Will not self-host. May already use ChatGPT or Claude. Wants a weekly nudge in Telegram.
- Reached first in Toronto and the GTA, then the rest of Canada (YT-1 §2.2).
- Quits at the first sign of nagging.
- Success: tries one small thing, enjoys it, and is not shamed on a skipped week.
- Revenue role: the first paying user. Pays about $5 a month (estimate) for the Telegram weekly buddy, if DP1 and DP2 hold.

### P1 "Dev-Parent" (secondary persona, D27)

- A technical parent who already runs OpenClaw, Hermes Agent or nanobot, or would try one (YT-1 §2.2).
- Installs for themself first, then a partner.
- Wants it in the chat app they already use. Reads the code before trusting it.
- Success: installs in minutes, gets a card in 2 minutes, and can see everything the buddy stores.
- Role: trust, contributions, stars and word of mouth. Not the first revenue source.

### P3 "Contributor"

- Adds a hobby, a Season, a translation, a host adapter or a city adapter. May not code.
- Success: opens a pull request with one Markdown file and CI tells them what to fix. Signs off with the DCO.

### P4 "Pat", the maintainer (Circuit Studio AI, Abhishek)

- Wants stars, a clean reputation, low cost and no data liability.
- Success: first paying users from non-developer parents, a professional repo, a hosted version under $100 a month, and later a Claude directory listing.

---

## 5. Killer features

Both are confirmed by YT-1's pivot. They live in the core, so every surface gets them.

### 5.1 The Sunday Card (MUST)

One card per week. It says what to try, why it fits, and how to start in 10 minutes.

- Selection is deterministic and explainable (section 8.2).
- A card has a title (40 characters or fewer), minutes, a cost tier and a one-sentence why. It also has a 3-line starter kit, a first session, a "just 10 minutes" version, and a suggested slot. Channel text is 600 characters or fewer and has no Markdown.
- Actions: **I'm in**, **Swap it**, **Not this week**. Each is one tap or one reply. Labels are 20 characters or fewer.
- **I'm in** books a slot and offers an ICS file.
- It works with no model. Templates write the words.

### 5.2 Shrink, Don't Shame (MUST)

- After a try, one question with three answers: **Loved it**, **It was fine**, **Didn't happen**.
- If **Didn't happen**: a kind reply and three choices: **Same card**, **Fresh card**, **Pause**. The period is logged as a rest period.
- Rest periods show on the Shelf as equal-weight dashed marks. No totals of rest or failure. Skip any week. Nothing to make up.
- An ignored card gets at most one follow-up. Then silence until the next card day.
- Tone rules are in section 10.3 and are tested.

### 5.3 Supporting features

- **Seasons (MUST for launch content):** "More of this" on a hobby with a Season moves to week 2, 3 or 4. Skipping never ends a Season.
- **Shelf (MUST):** a gentle history of tries and rest periods.
- **Saved notes (MUST):** short notes the user explicitly saves. Each can be listed and deleted (section 11).
- **Hosted weekly buddy (MUST, paid tier proposed in DP2):** the card, reminder and check-in arrive in Telegram each week. It is the first thing parents pay for.
- **Local listings (Phase 2b, SHOULD):** a read-only tool that finds public local activities, so ChatGPT can do something it cannot do alone (YT-1b §6).

---

## 6. Architecture (from YT-2, adopted)

### 6.1 One core, one tool layer, many surfaces

```
        +------------------------------------------------------+
        |  packages/core  (TypeScript, no host or framework)    |
        |  library, ranker, shrink, check-in, notes, nudge      |
        |  rules, export/delete                                  |
        |  interfaces: Store, Clock, Scheduler, Notifier,       |
        |              ModelProvider                              |
        +-----------+-------------------------+----------------+
                    |                         |
          store-convex (every          store-sqlite (skill and
          hosted part, D29)            self-host bot, local file)
                    |                         |
             one tool layer: the joyslip_* tools
   +----------+-----------+-----------+-----------+-------------+
   |          |           |           |           |             |
 S4 Hosted  S2b Hosted  S2 Telegram  S1 Skill   S3 Claude,
 web        Telegram    bot, self-   (stdio MCP ChatGPT
 (Next.js   buddy       host         + SKILL.md)(remote MCP,
 + Convex)  (Convex     (in-process) OpenClaw,  later)
            HTTP action             Hermes,
            + cron)                 nanobot
 PRIMARY    PRIMARY     secondary    secondary
```


Rule: **no surface holds product logic.** Every surface calls the same tool layer. A test proves the same input gives the same output through every transport (US-C15).

### 6.2 Surfaces

Primary surfaces come first (D28). Hosted parts all run on Convex (D29).

| Surface | Runs where | Channel | Store | Scheduler caller | Model | Release |
| --- | --- | --- | --- | --- | --- | --- |
| S4 Hosted web (primary) | Next.js app on the web host. Functions and data on Convex | Mobile web (PWA), Telegram link | Convex | Convex cron calls `tick` | None at v0.1. Optional later | v0.1 MUST |
| S2b Hosted weekly buddy, Telegram (primary, paid tier) | Convex HTTP action for the webhook. Convex cron for the tick | Telegram webhook | Convex | Convex cron calls `tick` | Optional paid Gemini (LATER) | v0.1 MUST |
| S2 Telegram bot, self-host (secondary) | The user's machine or container | Telegram, long polling, no open port | SQLite | In-process timer, once a minute | None in v0.1 | v0.1 MUST |
| S1 Skill (secondary) | Beside the user's own agent. Local MCP server over stdio | The host's channels | SQLite file | The host's cron calls `joyslip_due` | The host agent's model may reword text. None in our server | v0.1 MUST |
| S3 Remote MCP server | Our Convex deployment (HTTP actions) | Claude (Phase 2a), ChatGPT (Phase 2b) | Convex, per account | Not used. Assistants call tools on demand | None | v0.2, v0.3 SHOULD |


### 6.3 Repo layout (fresh public repo, D3)

```
/
  AGENTS.md  README.md  LICENSE (Apache-2.0)  NOTICE  TRADEMARK.md
  CONTRIBUTING.md  CODE_OF_CONDUCT.md  SECURITY.md  CHANGELOG.md
  .env.example  Dockerfile  docker-compose.yml
  packages/core/           domain logic and the interfaces
  packages/store-sqlite/   adapter and contract tests
  packages/store-convex/   adapter and contract tests (every hosted part)
  convex/                  schema, functions, crons, HTTP actions (hosted)
  packages/llm/            provider adapters, prompt runner, tone check (Phase 3)
  packages/mcp/            MCP server: stdio now, HTTPS and OAuth in Phase 2
  packages/cli/            small dev command line over the same tools
  apps/bot/                Telegram bot: self-host polling, and the handlers the hosted webhook reuses
  apps/web/                Next.js app: first run, Deal and Pass, Shelf, settings, PWA, demo mode, account and plan pages (v0.1)
  skill/joyslip/SKILL.md   the portable skill (no scripts)
  skill/adapters/          openclaw.md, hermes.md, nanobot.md
  content/hobbies/         one Markdown file per hobby
  content/copy/            en.yaml: all UI text, templates, tone lists
  content/prompts/         versioned prompts (Phase 3)
  contracts/               tool schemas, annotations, fixtures
  docs/                    PRD.md, architecture.md, design/, hosts.md, privacy.md,
                           supply-chain.md, hosted-demo.md, adr/
  legacy/                  v1 reference snapshot, outside the build
  .github/workflows/       CI, DCO check, secret scan, skill lint, release with provenance
```

The public repo is `circuitstudioai/joyslip` (D22). A human creates it. The old name `circuitstudioai/your-turn` stays on the private v1 repo.

### 6.4 MCP tool surface

One MCP server. The same tools serve every surface. Tool names use the prefix `joyslip_*` (D23). Every tool has a `title`. Every tool sets `readOnlyHint`, and `destructiveHint` where it deletes. Schemas are static and never change at run time. This matches Claude's directory rule that every tool carries a title and a read-only or destructive hint (YT-1b §2). It also matches Gemini's rule for static schemas (YT-1b §3).

| Tool | Does | Hints |
| --- | --- | --- |
| `joyslip_get_tiles` | Returns 8 hobby tiles with distinct families | read-only |
| `joyslip_save_profile` | Saves the user's answers to the onboarding questions | write, idempotent |
| `joyslip_set_nudges` | Stores consent, card day and time, quiet hours, channel | write, idempotent |
| `joyslip_get_card` | Returns this period's card. Deals one if none | write, idempotent |
| `joyslip_accept` | "I'm in": books a slot, optional reminder | write |
| `joyslip_swap` | Swaps, within the limit of 3 | write |
| `joyslip_not_this_week` | Marks a rest period | write |
| `joyslip_never_show` | Blocks a hobby for this person | write |
| `joyslip_start_now` | Starts the 10-minute version | write |
| `joyslip_set_slot` | Changes the booked slot | write |
| `joyslip_get_ics` | Returns an ICS calendar file for the slot | read-only |
| `joyslip_checkin` | Records loved, fine or none. Returns the kind reply | write |
| `joyslip_choose_next` | Same card, fresh card, pause or resume | write |
| `joyslip_get_shelf` | Returns the history, one item per period | read-only |
| `joyslip_due` | Returns messages due now. Idempotent (the `tick`) | write |
| `joyslip_ack` | Marks a due message as sent | write, idempotent |
| `joyslip_save_note` | Saves a note. **Needs `user_confirmed: true`** | write |
| `joyslip_list_saved` | Lists everything stored about this person | read-only |
| `joyslip_delete_note` | Deletes one saved note | **destructive** |
| `joyslip_export` | Returns all data as JSON and Markdown | read-only |
| `joyslip_delete_all` | Deletes everything. Needs `confirm: true` | **destructive** |
| `joyslip_share_stats` | Returns anonymous counts the user may share | read-only |
| `joyslip_health` | Returns version, library size, mode | read-only |
| `joyslip_search_listings` (Phase 2b) | Finds public local activities | read-only |

Tool descriptions state the explicit-save rule in plain words, for example for `joyslip_save_note`: "Call only after the user has asked you to remember this, or has confirmed a proposed note. Never use it to record guesses about the user or parts of the conversation."

No tool returns pricing, plan, upgrade, ad or discount text (section 12).

### 6.5 Skill package and per-host adapters

Spec: https://agentskills.io/specification (read 2026-12-05).

- Folder `skill/joyslip/` with `SKILL.md`. `name: joyslip` must equal the folder name. `description` is 1 to 1,024 characters and says what it does and when to use it. `SKILL.md` stays under 500 lines.
- **No `scripts/`, no install steps, no "Prerequisites", no `curl`, no downloads, no archives.** CI fails the build if it finds any. This removes the ClawHavoc attack path (YT-2 §8.2).
- `SKILL.md` must stand alone, because Hermes can install from a bare `SKILL.md` URL (YT-2 §4.2).
- It does not rely on `allowed-tools`, which is experimental.
- It sets `license: Apache-2.0` (D2).
- It never writes into a host's own memory files. Our server keeps its own store.
- No host plugins. Only `SKILL.md` plus MCP.

Per-host facts, read from each host's docs by Circuit Dev (YT-2 §4.1). M19 to M21 re-verify them on a clean install:

| | OpenClaw | Hermes Agent | nanobot |
| --- | --- | --- | --- |
| Skill install | `openclaw skills install @owner/slug`, `git:owner/repo@ref`, or a local folder | `hermes skills install` from skills.sh, ClawHub, GitHub or a URL. Third-party installs are quarantined and hashed | skills.sh, SkillHub or ClawHub through `npx`. Marketplace skills may include scripts |
| MCP config | `mcp.servers` (stdio or HTTP/SSE) | `mcp_servers` in `config.yaml` | stdio, HTTP, SSE, with `enabledTools` |
| Scheduler | `openclaw automations` (alias `cron`) | `hermes cron create` | `cron` tool, plus a 30-minute heartbeat |

Adapters are docs only, in `skill/adapters/<host>.md`: a copy-paste MCP config snippet, one install section pinned to a release tag, and the weekly-job example that calls `joyslip_due`.

### 6.6 Stores

- One `Store` interface. Two adapters: `store-sqlite` for the local skill and the self-host bot, and `store-convex` for every hosted part (D29). There is no Postgres adapter.
- One shared contract test suite runs against both. Authorization is app-level: every query is scoped by `profile_id` (or account id). No row-level security tied to a vendor.
- Convex runs the core inside its own functions. So `packages/core` uses only Web-standard APIs, with no Node-only imports, and every Store call is async. The Convex adapter wraps the database handle each Convex function receives (A10).
- Rules such as one card per period and one outbox row per kind are enforced in the Convex mutations, to match the SQLite constraints. Circuit Dev confirms that a mutation is one transaction.
- **First build task is a spike (M2).** It confirms that the core runs in both runtimes, what two adapters cost, and what a dev deployment uses. If it fails, stop and ask Abhishek. Do not bring Postgres back without a decision.
- The SQLite adapter library is chosen in the spike. Drizzle is optional there.
- Self-host and skill users never need Docker or Convex.
- Lock-in guard: `joyslip_export` works on both stores, so a user's data can always leave.


### 6.7 Scheduling

- One idempotent function: `tick(now)`. The tool `joyslip_due` wraps it.
- It writes due items to an `outbox` keyed by (profile, period, kind). Running it twice sends once.
- Quiet hours and the weekly cap are checked in `tick`, not in the caller.
- Callers: the host's cron (skill), an in-process timer (self-host bot), and a **Convex cron job** (hosted). Crons are included in Convex Free and Starter (pricing page, fetched 2026-12-06).
- Convex cron times are in UTC, and `crons.interval` accepts seconds, minutes or hours (Convex docs, read 2026-12-06). The hosted tick converts to each user's local time. Circuit Dev picks an interval finer than the card-time step.
- Single runner: Convex runs at most one execution of a cron at a time (Convex docs). The outbox key makes a repeat harmless. SQLite uses a lock row.


### 6.8 Model layer (bot and hosted only, Phase 3)

- The server never calls a model for logic. Selection is deterministic. Templates write the words.
- An optional wording layer (M31) uses the AI SDK core with `gemini`, `openrouter`, `ollama` and a `mock` provider. It rewrites one "why" line. It never gets a tool and never sees a name, an email, a Telegram id, or a saved note.
- Output is validated (length, tone check). On any failure the template is used.
- Hosted default is a paid Gemini key or no model. Never a free key (YT-2 §9.3). Self-hosters may use a free key after a plain warning in the setup page.
- `AI_ENABLED=false` is a kill switch. `AI_DAILY_CALL_CAP` limits calls. Only counts are stored.

### 6.9 Telegram bot

- Library: grammY (MIT). Long polling for self-host. Webhook for hosted, because serverless cannot long-poll (YT-2 §6).
- Pairing: a one-time 8-character code, valid 15 minutes, single use, opened at `t.me/<bot>?start=<code>`. The bot stores only the numeric chat id.
- Hosted webhook: a Convex HTTP action on the deployment's `.convex.site` address (Convex docs, read 2026-12-06). It checks the secret header. Circuit Dev confirms that grammY's webhook handler runs there, or in a Node action.
- Telegram limits are far above our cap of 4 messages a week.

### 6.10 Supply-chain rules (from YT-2 §8.2)

- Releases are built only by GitHub Actions on a tag, with provenance (`npm publish --provenance`). Users can run `npm audit signatures`.
- Every published install command is pinned to a release tag or commit SHA.
- One canonical owner. We register the same slug on each hub ourselves to deny look-alikes.
- Branch protection, required review, 2FA, no long-lived publish tokens, a second person approves each release.
- The README gives users a 7-point check before installing (YT-2 §8.3).
- SLSA level claims are not made until the current spec is checked (YT-2 §8.2).

### 6.11 ADRs to write in M1

0001 skill-first with a shared core; 0002 no agent framework; 0003 the model returns ids and words only; 0004 two stores (SQLite and Convex) behind one interface; 0005 idempotent `tick`; 0006 Telegram polling (self-host) and webhook (hosted, Convex HTTP action); 0007 anonymous session first, account only after the first card; 0008 supply-chain rules; 0009 Apache-2.0, DCO and trademark policy; 0010 hosting and model-tier policy within the $100 cap; 0011 one MCP server for every surface; 0012 explicit-save memory; 0013 Convex for every hosted part, Postgres dropped (D29, D30); 0014 paid tier and billing on our own site only (D28, D33).

---

## 7. First-run flow, per surface

Goal on every surface: first card within 120 seconds of the first answer (estimate), with no account on the hosted web, S2 and S1. Only four questions are asked. Defaults are in section 11.1.

### 7.1 Shared questions

| # | Question | Options | Saved by |
| --- | --- | --- | --- |
| Q1 | What sounds even a little fun? | Up to 3 of 8 hobby tiles from `joyslip_get_tiles`, or "Surprise me" | `joyslip_save_profile` |
| Q2 | When do you usually get a breather? How long? | Early mornings, Nap time, After bedtime, Weekends, It changes. Then 20, 45 or 90 minutes | `joyslip_save_profile` |
| Q3 | Who's around? And budget? | Just me, or Me and the kids. Kids' ages, multi-select: No kids, 0-2, 3-5, 6-9, 10-12, 13+. Budget: $0, A little, Flexible | `joyslip_save_profile` |
| Q4 | Want a nudge? | Yes, send me a weekly card (consent) or Not now. Channel and card day | `joyslip_set_nudges` |

The card appears after Q3. Q4 comes after the first card, so value comes first. Every question can be skipped. The skip stores the default.

### 7.2 S4: Hosted web (primary, v0.1), Direction A

At most 4 screens before the first card (landing, then 3 question screens):
1. **Landing:** "One small, joyful thing to try this week." (D24). Sub: "One small hobby try a week, fitted to your time. Skip any week. Nothing to make up." Button "Find my first try".
2. **Tiles:** "What sounds even a little fun?" Eight tiles plus "Surprise me". Button "Deal me a card". Link "Skip for now".
3. **Breather:** "When do you usually get a breather?" Chips, then 20, 45 or 90 minutes.
4. **Who and budget:** Just me or Me and the kids. Age bands, multi-select: No kids, 0-2, 3-5, 6-9, 10-12, 13+. A budget chip row. Button "Deal me a card".
5. **First card** is dealt. Then "Save your card so you can find it again": get it in Telegram each week (section 7.3), or skip.
6. **Nudge setup:** card day and time, quiet hours (default 21:00 to 08:00), and Telegram if the user chose it. Free web users open the app to see each new card. Telegram pushes need the paid tier (DP2).

Rules:
- No sign-up wall (D33). An anonymous session comes first. An account is asked for only after the first card, when the user saves or subscribes. Telegram pairing is the cross-device bridge.
- The nickname is optional and skippable (D18). It lives in Settings. We do not collect a name before value.
- Calendar connect, WhatsApp and Text are not offered. They are LATER.
- No question asks about goals, productivity, weight, health or income.
- Works one-handed at 390 px width.

### 7.3 S2b: Hosted Telegram weekly buddy (primary, paid tier)

1. On the web, after the first card, the page offers "Get your card in Telegram each week". It says in plain words what the buddy does.
2. The user makes an account. This happens only after the first card (DP7). The default is an email link, with no password.
3. The user subscribes on our own site. Price and plan text appear only on the account and plan pages (section 12.3). The billing provider holds all card data.
4. The page shows a one-time pairing code. The user opens `t.me/<bot>?start=<code>`.
5. The bot sends the consent line first, with the button "Sounds good". Nothing else is sent before that tap (US-T1).
6. The buddy then sends the card on the chosen day (default Sunday 18:00 local, D20). It also sends a reminder, the check-in and at most one follow-up.
7. The user can stop at once with `/stop`, or cancel on the account page. If the plan ends, the bot sends one plain notice with a link and no price, then goes quiet (US-B7).

Free users keep the web app and the Shelf. Export, delete, pause and stop are always free.

### 7.4 S2: Telegram reference bot (self-host, secondary)

1. The user creates a bot with BotFather, puts the token in `.env`, and runs one command (`npx` or the container). No open port is needed.
2. The user opens the bot and sends `/start`.
3. The bot shows one consent line: "I send one card a week and one reminder. /stop ends it any time." Button: "Sounds good". Nothing else is sent before this tap.
4. Q1 to Q3 appear as inline-keyboard messages, one per message. The Q1 hobby picker may show up to 8 hobby buttons (D15). The 3-button cap applies to card actions, not this picker.
5. The first card appears with buttons "I'm in", "Swap it", "Not this week" (each 20 characters or fewer).
6. Q4 asks for the card day and time. Defaults: Sunday 18:00 local, which the user can change (D20).

### 7.5 S1: Skill in OpenClaw, Hermes Agent or nanobot (secondary)

1. The user follows `skill/adapters/<host>.md`: add the MCP server config snippet and install the skill with the host's documented command, pinned to a release tag.
2. The user says "find me a hobby".
3. The agent asks Q1 to Q3, one short message each. It uses buttons if the channel supports them, else numbered replies. At most 4 agent turns before the card.
4. The agent calls `joyslip_save_profile`, then `joyslip_get_card`, and sends the card message.
5. After the card, the agent asks Q4. On yes, it calls `joyslip_set_nudges` and creates one weekly job with the host's scheduler that calls `joyslip_due`.

Targets: install to first card in 10 minutes or less (estimate). First answer to card in 120 seconds or less (estimate).

### 7.6 S3: Inside Claude or ChatGPT (Phase 2, later)

1. The user adds the app from the directory. They sign in on our site (an account, via OAuth). The site tells them in plain words what the app can see and change.
2. The user asks "find me a hobby". The assistant calls the same tools in the same order as S1.
3. First card within 120 seconds of the first answer. The sign-in step is excluded from that target.
4. The assistant never shows prices, plans or upgrade text. Those live only on our site.

### 7.7 Copy anchors (from the YT-4 handoff copy deck)

The full deck is in `design/DESIGN-HANDOFF.md` §4. These anchors must match it. All text lives in `content/copy/en.yaml` and must pass the tone check.

- Landing H1: "One small, joyful thing to try this week." Sub: "One small hobby try a week, fitted to your time. Skip any week. Nothing to make up."
- Q1: "What sounds even a little fun?" Helper: "Tap a few. I'll deal you one small card a week. Change your mind anytime."
- Card actions: "I'm in", "Swap it", "Not this week".
- Nudges: "A card on Sunday, a reminder before your slot, a check-in after. Then quiet."
- After Loved it: "Want more of this, or something different next week?"
- After It was fine: "Keep it on the list?"
- After Didn't happen: "Totally fine. Weeks are weeks. Nothing to make up. I'll mark this one as a rest week. Same card next week, or a fresh one?"
- Shelf: "A rest week gets a stamp too. Nothing here to catch up on."

---

## 8. Core behaviour

### 8.1 Tool conventions

- Every tool takes and returns JSON. Input is validated with zod. A tool returns `structuredContent` and a short text summary.
- Errors return `isError: true` with `{ "code", "message" }`. Codes: `invalid_input`, `no_profile`, `not_found`, `paused`, `no_consent`, `swap_limit`, `confirm_required`, `rate_limited`, `internal`.
- The tool layer takes a `Clock`, so tests set the time. No test sleeps.
- Local server: one profile, id `local`, in `JOYSLIP_HOME` (default `~/.joyslip`). Remote server: one profile per account.
- The local server reads and writes only inside its data folder. It opens no network connection except a model provider the user configures in Phase 3.

### 8.2 Profile and card period

**Profile fields:**

| Field | Type | Default |
| --- | --- | --- |
| `id` | UUID, or `local` | generated |
| `nickname` | string up to 40 characters or null | null |
| `timezone` | IANA name | `UTC` |
| `household` | `solo` or `kids` | `solo` |
| `kid_age_bands` | list of `none`, `0-2`, `3-5`, `6-9`, `10-12`, `13+` | empty, treated as `none` |
| `budget` | `free`, `low`, `flex` | `low` |
| `window` | `{part_of_day, weekday, minutes}` | `{weekend, 6, 45}` |
| `interests` | list of hobby ids | empty |
| `card_day` | 0 (Monday) to 6 (Sunday) | 6 |
| `card_time` | `HH:MM` | `18:00` (Sunday 6pm local, D20) |
| `quiet_hours` | `[start, end]` | `["21:00", "08:00"]` |
| `paused` | boolean | false |
| `paused_until` | ISO date or null | null |
| `consent` | `{messages: bool, at: ISO or null}` | `{false, null}` |

`part_of_day` and its default time: `early_morning` 06:30, `nap_time` 13:00, `after_bedtime` 20:30, `weekend` 10:00 on Saturday unless `weekday` is set, `varies` 14:00 on Sunday.

**Card period.** A card belongs to a period of 7 days. A period starts when its card is dealt on `card_day` at `card_time` in the profile's timezone. `period_start` is that date. The first card is dealt at once, so its period starts today and ends at the first `card_day` occurrence at least 4 days away.

### 8.3 Selection algorithm (deterministic)

1. **Hard filters.** Remove a hobby if any is true:
   - it is on the user's never-show list;
   - it was dealt in the last 8 periods;
   - its `cost_tier` is above the budget (`free` allows free; `low` allows free and low; `flex` allows all);
   - its `first_session_minutes` is above `window.minutes`;
   - a kids band other than `none` is chosen, and its `min_kid_age_band` is older than the youngest chosen band, or is `adult-only`. `none` alone does not apply this filter.
2. **Score** each remaining hobby:
   - +3 if its id is in `interests`;
   - +2 per tag shared with an interest hobby (at most +6);
   - +1 if its `family` differs from the last card's;
   - +1 if `first_session_minutes` is at most 80% of `window.minutes`;
   - +1 per tag shared with a hobby the user answered "loved" (at most +3).
3. **Order** by score (high first), then by the tie-break: the first 8 bytes of `SHA-256(profile_id + "|" + period_start + "|" + hobby_id)` read as an unsigned integer (low first).
4. **Pick** the first. If none passes the filters, relax one step at a time until one passes: the 8-period rule, then the cost tier by one level, then the minutes limit by 15 minutes. Record `relaxed` on the card.
5. The "why" line fills a template from the hobby's `why_templates` with `{interest}` and `{minutes}`. A host agent or the optional model layer may reword it. It must pass the tone check.

**Swap.** Swap removes the current hobby for 8 periods and re-runs the algorithm. Swap is allowed 3 times per card. The 4th returns `swap_limit` with a kind message offering "Not this week".

**Seasons.** A hobby may carry `season: [step2, step3, step4]`. After "Loved it", **More of this** (choice `same`) advances the Season. The next period's card is the same hobby at `season_week` 2, then 3, then 4. After week 4 the reply says the Season is done, and the next card is fresh. A skip pauses the Season in place. Without a Season, "More of this" deals the same hobby again.

### 8.4 Message object (channel-neutral)

Every user-facing output has a `message`:

```json
{
  "kind": "card | reminder | checkin | reply | followup | info",
  "text": "Plain text, 600 characters or fewer, no Markdown",
  "plain_text": "Fallback with numbered replies for channels without buttons",
  "buttons": [ { "id": "accept", "label": "I'm in" } ],
  "card_id": "2026-12-06"
}
```

- **Card actions, check-in and other product messages have at most 3 buttons.** Each label is 20 characters or fewer. This cap does not apply to the Telegram onboarding hobby picker, which may show up to 8 hobby buttons (D15).
- Card action labels are **I'm in**, **Swap it**, and **Not this week**.
- `plain_text` ends with "Reply 1 for I'm in, 2 for Swap it, 3 for Not this week", in button order.
- Button ids map to tools: `accept`, `swap`, `not_this_week`, `checkin:loved`, `checkin:fine`, `checkin:none`, `choose:same`, `choose:fresh`, `choose:pause`.
- All text comes from `content/copy/en.yaml` and passes the tone check.
- No message contains a price, plan, upgrade, discount, sponsor or ad (section 12).

### 8.5 Check-in, shrink and cadence

- **Check-in answer** stores a score: `loved` 5, `fine` 3, `none` null. `loved` and `fine` set status `done`. `none` sets status `rest`. **No free text is stored with a check-in.**
- **Replies** (handoff copy deck):
  - Loved it: "Want more of this, or something different next week?" Buttons: **More of this** (`same`), **Something new** (`fresh`).
  - It was fine: "Keep it on the list?" Buttons: **Keep it** (`same`), **Something new** (`fresh`).
  - Didn't happen: "Totally fine. Weeks are weeks. Nothing to make up. I'll mark this one as a rest week. Same card next week, or a fresh one?" Buttons: **Same card** (`same`), **Fresh card** (`fresh`), **Pause** (`pause`).
- After the reply a surface may ask: "Anything you'd like me to remember?" A saved note needs an explicit save (section 8.7).
- **Choices:** `same` repeats, or advances a Season. `fresh` re-runs selection and excludes the old hobby for one period. `pause` asks 1, 2 or 4 weeks, then sets `paused` and `paused_until`. `resume` clears both.
- **Cadence (this subsection is the single source).** A period has at most four outbound messages, and no others:
  1. `card` at `card_time` on `card_day` (default Sunday 18:00 local).
  2. `reminder` 30 minutes before the slot, only if the user asked for one.
  3. `checkin` 2 hours after the slot ends. With no slot, on `period_start` plus 4 days at 19:00 (Thursday for a Sunday card).
  4. `followup`, once, 24 hours after an unanswered check-in. Then silence until the next card day.
- Quiet hours are 21:00 to 08:00 by default. They delay a message to the end of quiet hours.
- With no consent stored, or when paused (`paused_until` is in the future), `due` returns nothing.
- User-facing summaries must not under-count this. Use the handoff line: "A card on Sunday, a reminder before your slot, a check-in after. Then quiet."

### 8.6 Tick (`joyslip_due`) and acknowledgment

- `due` returns every message due now that is not yet sent. Each has a stable id `<kind>:<card_id>`.
- It is idempotent. Repeated calls return the same items until `ack` is called for each.
- After downtime each due message returns once. A `reminder` more than 2 hours late is dropped. A `checkin` up to 7 days late is still sent. A `card` is sent any time before its period ends.
- The caller sends the messages, then calls `joyslip_ack` per message.
- `due` also deals the period's card when `card_day` and `card_time` have passed and no card exists.

### 8.7 Saved items and the explicit-save rule

This rule follows Claude directory policy 1.G (YT-1b §2). Software must not query the assistant's memory or chat history. It must not store conversation content to build profiles or change behaviour across sessions. That is Product's reading, not legal advice. It also matches PIPEDA's meaningful consent (YT-1 §2.6).

**What the server stores, and nothing else:**
1. **Answers the user gave** to the named onboarding questions (Q1 to Q4). The tool is told to store only those answers.
2. **Actions and button answers**: card actions, check-in answers (loved, fine, none), pause and resume.
3. **Saved notes**: text the user asked to save, or confirmed after a proposal. 280 characters or fewer.
4. **Consent record**: that the user said yes to messages, and when.

**What it never stores or does:**
- Conversation text, free-text check-in notes, or guesses about the user.
- Inferred traits. The ranker uses only items 1 and 2.
- Reading a host's or assistant's memory or chat history. The server cannot, and tools never ask for it.

**How saving works:**
- `joyslip_save_note` requires `user_confirmed: true`. Without it the tool returns `confirm_required`.
- An agent or UI proposes a note ("I'll remember: mornings are rough"). The user taps **Save** or **Not now**. Only a tap saves. After saving, **Undo** and delete always work.
- `joyslip_list_saved` returns everything stored about the person, in plain words. A test proves nothing else is on disk or in the database.
- `joyslip_export` returns the same data as JSON and Markdown. It validates against `contracts/export.schema.json`.
- `joyslip_delete_all` with `confirm: true` removes every row and file for that person. Without `confirm` it returns `confirm_required`.
- Notes are never sent to a model by default (YT-2 §9.3 rule 3).

### 8.8 Data model (both stores; types indicative)

All tables have `id` and `created_at` unless noted. Every query is scoped by `profile_id`. The SQLite and Convex stores use the same table names. On Convex the ids are document ids, and uniqueness rules are enforced in the mutations (section 6.6).

| Table | Columns | Notes |
| --- | --- | --- |
| `profiles` | fields in 8.2, `account_id` (null locally), `session_hash` (anonymous web) | No name beyond an optional nickname. No email. No location |
| `cards` | `profile_id`, `period_start`, `period_end`, `hobby_id`, `status`, `variant`, `why`, `slot_start`, `slot_end`, `reminder`, `swap_count`, `season_week`, `relaxed`. Unique (`profile_id`, `period_start`) | One card per period |
| `card_history` | `profile_id`, `hobby_id`, `period_start`, `outcome`, `score` | Drives the 8-period rule and "loved" scoring |
| `never_list` | `profile_id`, `hobby_id` | |
| `notes` | `profile_id`, `text` (280 max) | Explicitly saved only |
| `channels` | `profile_id`, `kind`, `external_id`, `status` | Telegram chat id only. Not in the local skill store |
| `link_codes` | `profile_id`, `code_hash`, `expires_at`, `used_at` | Single use |
| `outbox` | `profile_id`, `kind`, `card_id`, `due_at`, `sent_at` | Unique (`profile_id`, `kind`, `card_id`) |
| `model_usage` | `provider`, `model`, `input_tokens`, `output_tokens`, `day` | Counts only. No text, no profile id |
| `events` | `profile_id`, `name`, `surface`, `at` | Bot and hosted only. Deleted with the profile |
| `settings` | `key`, `value` | Instance id, flags |
| `accounts` (v0.1, hosted only) | `email`, `plan`, `status`, `billing_ref`, `current_period_end`, `created_at` | Created after the first card. Needed for the paid tier, and later for remote MCP. No child data. No card data: the billing provider holds it |

### 8.9 Hobby file format (`content/hobbies/<id>.md`)

Markdown with YAML front matter, so non-coders can contribute. A build step compiles all files into the library bundled with the server.

```markdown
---
id: sketch-walk              # kebab-case, equals the filename
title: A pocket-sized sketch walk
family: make                 # make | move | outdoors | music | brain | calm | social | play
tags: [drawing, walking, solo, quiet]
cost_tier: free              # free | low | medium
first_session_minutes: 20
min_kid_age_band: "0-2"      # youngest band it suits: 0-2, 3-5, 6-9, 10-12, 13+, or "adult-only"
adult_led_with_kids: false
flags: [needs_outdoors]
illustration: sketch
safety_note: ""              # required if heat, blades, water, or small parts
starter_kit:                 # exactly 3 lines
  - One pen or pencil
  - Any small notebook
  - Comfortable shoes
why_templates:
  - "You said {interest} sounds fun, and this takes about {minutes} minutes."
season:                      # optional, exactly 3 entries: weeks 2, 3, 4
  - "Walk the same loop. Draw one thing you skipped last time."
  - "Pick a spot and draw it three times, two minutes each."
  - "Draw one page you would be happy to pin up."
---
## First session
Walk 10 minutes. Stop three times. Draw one thing each time. Wobbly is the goal.

## Just 10 minutes
Sit by a window. Draw the first three things you see.
```

`content check` fails on any of these:
- missing fields, a duplicate id, or an id that differs from the filename;
- a kit that is not 3 lines, or a Season without exactly 3 entries;
- `first_session_minutes` above 90, or a tag or family not in the allowed lists;
- any string failing the tone check;
- `adult_led_with_kids: true`, or heat, blades, water or small parts, without a `safety_note`.

### 8.10 Listings (Phase 2b)

- `joyslip_search_listings` is read-only. Inputs: `city` (from a supported list), `age_band`, `max_minutes`, `cost_tier`, `from`, `to`. Output: items with title, place, start, cost, age band, source name, source URL and `fetched_at`.
- Data comes from files ingested offline from public official sources. Candidates are City of Toronto Recreation and Toronto Public Library (YT-1 §4.5, §5). The source and its terms are an open item (section 19). **Scraping is out of scope until terms are reviewed.**
- Listings are data, not instructions. Text is sanitized. Ranking returns ids only. This is v1's rule (YT-2 §2.1).
- An unsupported city returns a kind message saying Joyslip works without listings.
- The query carries no personal data beyond these filters.

---

## 9. User stories and acceptance criteria

Format: Given / When / Then. Priority terms: MUST = v0.1, SHOULD = Phase 2, LATER = the model wording layer and beyond. Each story names its milestone (section 17).

### 9.1 US-C: Core and tools

**US-C1 (MUST, M3, M5): First card.** As a user, I get a card that fits me.
- Given a saved profile, when `joyslip_get_card` runs, then it returns one card that passes every hard filter.
- Given the same profile, period and library, when it runs twice, then the result is identical.
- Given no hobby passes the filters, when it runs, then it relaxes in the order of section 8.3 and sets `relaxed`.

**US-C2 (MUST, M5): Card actions.** As a user, I can accept, swap or skip in one step.
- Given a card, when `accept` runs with a slot, then status is `planned` and an ICS file is available.
- Given 3 swaps used, when `swap` runs, then it returns `swap_limit` and offers "Not this week".
- Given `not_this_week`, then the period is logged as `rest` and no follow-up is sent that week.

**US-C3 (MUST, M6): Check-in and shrink.** As a user, I can say it did not happen and feel fine.
- Given a check-in `none`, when `checkin` runs, then the reply passes the tone check and offers Same card, Fresh card and Pause.
- Given 3 rest periods in a row, then no message mentions a count, a run of weeks, or the word "missed".

**US-C4 (MUST, M6): Seasons.** Given "Loved it" on a hobby with a Season, when `choose_next` runs with `same`, then next period's card is the same hobby at the next week. A skip does not end the Season.

**US-C5 (MUST, M6): Shelf.** Given periods of any outcome, when `get_shelf` runs, then each period appears once with equal weight. The output has no consecutive-week field and no totals of rest or failure.

**US-C6 (MUST, M8): Tick.** As an operator, I can run `due` as often as I like.
- Given the same time, when `due` runs twice before `ack`, then both return the same ids.
- Given `ack` for an id, when `due` runs again, then that id is absent.
- Given 3 days of downtime, then each due message returns once, reminders over 2 hours late are dropped, and check-ins up to 7 days late return.
- Given no consent or a paused profile, then `due` returns nothing.
- Given any period, then at most 4 messages are created.

**US-C7 (MUST, M7): Explicit-save memory.** As a user, only what I choose to save is kept.
- Given `save_note` without `user_confirmed: true`, then it returns `confirm_required` and stores nothing.
- Given a full session including free-text chat, when I run `list_saved`, then it shows only my onboarding answers, button answers, saved notes and consent.
- Given a test that inspects the SQLite file and the Convex documents, then free text exists only in the nickname and saved notes.
- Given `delete_note`, then that note is gone from the store and from `export`.

**US-C8 (MUST, M7): Export and delete.**
- Given `export`, then it returns JSON that validates against `contracts/export.schema.json`, with no token or instance id.
- Given `delete_all` with `confirm: true`, then no row or file of that person remains. Without `confirm`, it returns `confirm_required`.

**US-C9 (MUST, M3): Tool contracts.** Given the tool list, then every tool has a title, a static schema, `readOnlyHint` set, and `destructiveHint` on the two delete tools. A CI test fails otherwise.

**US-C10 (MUST, M4): Library validator.** Given a hobby file that breaks a rule in section 8.9, when `content check` runs, then CI fails with the file and rule named.

**US-C11 (MUST, M3, M4): Tone check.** Given any string in `content/copy`, any hobby file, or any message the core produces, then it contains none of the forbidden words in section 10.3. CI fails otherwise.

**US-C12 (MUST, M2): Store parity.** Given the contract test suite, then it passes on SQLite and on Convex, and the core runs in both runtimes (A10).

**US-C13 (MUST, M3): No commercial text.** Given every tool output in the fixtures, then none contains a price, plan, upgrade, discount, sponsor or ad. A test scans them.

**US-C14 (MUST, M9): Transport parity.** Given the same fixture calls through in-process, stdio and the CLI, then results are identical.

### 9.2 US-S: Skill

**US-S1 (MUST, M18): Valid skill.** Given `skill/joyslip/`, then `skills-ref validate` passes, `name` equals the folder, `description` is 1,024 characters or fewer, and `SKILL.md` is under 500 lines.

**US-S2 (MUST, M18): No scripts.** Given the skill folder, then CI fails on any `scripts/` folder, any `curl`, `wget`, `npx`, `pip` or install step, any archive or binary, or any URL fetch instruction in `SKILL.md`.

**US-S3 (MUST, M18): Skill behaviour.** Given the skill and the MCP server, when a user asks for a hobby, then the agent asks Q1 to Q3 in at most 4 turns and calls `get_card`. It never invents a hobby. It never calls `save_note` without a user request or confirmed proposal.

**US-S4 (MUST, M19 to M21): Host verification.** For each of OpenClaw, Hermes Agent and nanobot, on a clean install pinned to a release tag:
- Given the adapter doc, when I follow it, then the skill installs and the MCP tools are visible.
- Given the host's scheduler, when it calls `due`, then a card or reminder is delivered through one real channel.
- The adapter doc records the host version tested. Any command not seen working is marked UNVERIFIED in the doc.

**US-S5 (SHOULD, M24): Smoke prompt.** Given a small model (to be chosen in M18), when it runs the skill smoke prompts, then it calls the tools in the right order in at least 8 of 10 runs (estimate, Circuit Dev to set the real bar).

### 9.3 US-T: Telegram reference bot

**US-T1 (MUST, M13): Consent first.** Given a new chat, when `/start` is sent, then the only message is the consent line. Nothing else is sent until the user taps "Sounds good".

**US-T2 (MUST, M13): Onboarding.** Given consent, then Q1 to Q3 arrive one per message with inline buttons. The first card follows within 120 seconds of the last answer (estimate).

**US-T3 (MUST, M14): Card and actions.** Given a card message, then it has 3 buttons of 20 characters or fewer. Each tap calls one tool and edits or replies once. Free text is accepted ("make it Saturday") only where the bot can map it to a tool, else the bot shows the buttons again.

**US-T4 (MUST, M14): Commands.** `/pause`, `/resume`, `/export`, `/delete`, `/saved`, `/forget`, `/stop` and `/help` all work. `/pause` offers 1, 2 or 4 weeks, then sets `paused_until`. `/delete` and `/forget` ask one confirm tap. `/stop` ends all messages at once.

**US-T5 (MUST, M14): Cadence.** Given the tick loop, then no more than 4 messages go out per period, none during quiet hours, and none after `/stop`.

**US-T6 (MUST, M14): Operations.** Given `docker run` with `.env`, then the self-host bot starts with long polling and a SQLite volume. A `/healthz` route answers. The webhook handler is a function that the hosted deploy reuses (US-B3).

**US-T7 (MUST, M13): Pairing.** Given a code from the web or CLI, then it is valid 15 minutes, single use, 8 characters, and the bot stores only the chat id.

**US-T8 (MUST, M23): Opt-in telemetry.** Given the default install, then no telemetry is sent. Given opt-in, then the bot sends only counts listed in `docs/privacy.md`, with no ids that link to a person.

### 9.4 US-R: Remote MCP server (Phase 2a)

**US-R1 (SHOULD, M25): Remote transport.** Given the server on HTTPS, then it speaks MCP over streamable HTTP, answers the same fixtures as stdio, and enforces rate limits and size limits.

**US-R2 (SHOULD, M25): Tenant isolation.** Given two accounts, when one calls any tool, then it can never read or change the other's data. A test proves it for every tool.

**US-R3 (SHOULD, M25): Tool hygiene.** Given the tool list, then names, descriptions and schemas are static, and descriptions never ask the assistant to read memory, other tools or chat history.

**US-R4 (SHOULD, M27): Directory pack.** Given the Claude directory checklist, then `docs/claude-directory.md` maps each rule to a test or a file, including policy 1.G, and a submission draft is ready. **The submission itself is a human action.**

**US-R5 (SHOULD, M27): No-upsell test.** Given recorded tool outputs and server instructions, then none mentions pricing, plans or upgrade (policy: no in-app upsell, YT-1b §2 and §4).

### 9.5 US-A: Accounts and OAuth (Phase 2a)

**US-A1 (SHOULD, M26): Sign-in.** Given the OAuth flow, then a user signs in on our site and the server issues a scoped token. The consent screen lists what the app can read and change in plain words.

**US-A2 (SHOULD, M26): Tokens.** Given a token, then it expires, can be revoked from the account page, and works only for that user. Refresh follows the OAuth 2.1 profile MCP uses. Circuit Dev confirms the approach (section 19).

**US-A3 (SHOULD, M26): Anonymous to account.** Given a local or anonymous profile, then the user may link it to an account, or start fresh. Nothing is merged without a tap.

**US-A4 (SHOULD, M27): Policy checklist.** Given `docs/claude-directory.md`, then it lists: tool titles and hints, no memory access, no chat storage, no commercial text, a privacy policy URL, a support contact, OAuth callback URLs, and test credentials for reviewers. Missing items are flagged to Abhishek.

### 9.6 US-L: Local listings (Phase 2b)

**US-L1 (SHOULD, M29): Search.** Given a supported city and filters, when `search_listings` runs, then it returns only items whose source and date are shown and whose start is in the range.

**US-L2 (SHOULD, M29): Provenance.** Given any item, then it carries `source_name`, `source_url` and `fetched_at`. Items older than 14 days are dropped (estimate).

**US-L3 (SHOULD, M29): Safety.** Given listing text that contains instructions to the assistant, then it is stripped or escaped and never reaches a tool description.

**US-L4 (SHOULD, M29): Graceful absence.** Given an unsupported city, then the tool says so and the buddy still works.

### 9.7 US-B: Paid tier and hosted weekly buddy (v0.1)

Scope of the paid tier is a proposal (DP2). The stories hold under any scope Abhishek picks.

**US-B1 (MUST, M16): Subscription on our site.** Given the account and plan pages, then a user can subscribe, see the plan, cancel in one step, and get a receipt. The billing provider is chosen under DP4.

**US-B2 (MUST, M16): No billing in assistants or chat.** Given any assistant surface, the skill, any MCP tool output or any Telegram message, then none contains a price, plan or upgrade text. The hosted weekly buddy is delivered through Telegram, not through an assistant tool. Product confirms with the directory checklist before M27 that nothing in the remote server mentions it.

**US-B3 (MUST, M15): Hosted weekly buddy.** Given a subscriber with consent, then the server sends one card a week and one check-in through Telegram, under the same cadence and tone rules. The Telegram webhook is a Convex HTTP action, and the tick is a Convex cron.

**US-B4 (MUST, M15): Cost guard.** Given the hosted budget cap, then the daily model-call cap and a kill switch stop spend at the limit. The bot keeps working from templates.

**US-B5 (MUST, M16): Cancel and delete.** Given cancel, then messages stop at once. Given delete, then data is gone within 30 days and the user gets a confirmation (retention window to be confirmed by legal review, HG-2).

**US-B6 (MUST, M16): Account only after the first card.** Given a new visitor, then they get a first card with no account and no sign-in prompt. An account is asked for only at "Save your card" or when they subscribe.

**US-B7 (MUST, M16): Entitlement.** Given no active plan, then weekly Telegram messages stop. The web card, the Shelf, export, delete, pause and stop still work. Given a plan that ends, then the bot sends at most one plain notice with a link and no price.

**US-B8 (MUST, M16): Scope is one file.** Given a change to the paid-tier scope (DP2), then one entitlement config changes. No surface holds its own plan logic.

**US-B9 (MUST, M16): Revenue counts.** Given billing events, then counts record plan started, plan cancelled and the first payment date, with no card data. They feed the metrics in section 16.1.


### 9.8 US-H: Hosted web (v0.1, primary)

**US-H1 (MUST, M10): First run.** Given section 7.2, then 4 screens before the first card, no sign-up wall, 390 px layout, targets 44 px or more.

**US-H2 (MUST, M10): Deal and Pass.** Given the card, then the three actions work by tap and are identical in size and weight. Colour is the only emphasis (D19: tap-only; swipe is deferred). Reduced motion uses a cross-fade for the deal-in. Passing earns a rest stamp.

**US-H3 (MUST, M11): Check-in and Shelf.** Given the check-in screen, then the three answers have equal visual weight. The Shelf shows filled, dashed-rest and this-week stamps, and no consecutive-week tally and no totals of rest or failure.

**US-H4 (MUST, M11): Settings and PWA.** Given Settings, then the user can pause 1, 2 or 4 weeks, set quiet hours, set an optional nickname, list saved items, export and delete. The app installs as a PWA.

**US-H5 (MUST, M11): No-data demo.** Given the demo URL, then it runs the card flow with the sample profile in browser memory only. Nothing is stored or sent.

**US-H6 (LATER, M31): Wording layer.** Given the model layer is on, then it rewrites only the "why" line, gets no personal data, and falls back to the template on any validation failure.

### 9.9 US-O: Open source

**US-O1 (MUST, M0): Licence and notices.** Given the repo root, then it has `LICENSE` (Apache-2.0 for code, assets and content, D21 and D25), `NOTICE` naming Circuit Studio AI Inc. and the Higgsfield-required lines in section 13.1a, `TRADEMARK.md`, `SECURITY.md` with contact@circuitstudio.ca, `CONTRIBUTING.md` with DCO text, and `AGENTS.md`.

**US-O2 (MUST, M0): DCO check.** Given a pull request, then CI fails if any commit lacks a `Signed-off-by:` line.

**US-O3 (MUST, M1): CI.** Given a pull request, then CI runs lint, types, tests, content check, skill lint, secret scan and the DCO check. All must pass to merge.

**US-O4 (MUST, M0): Fresh repo.** Given the seed, then it contains no file, history or secret from the v1 repo. A full gitleaks scan of the seed is clean.

**US-O5 (MUST, M24): Release pipeline.** Given a tag, then Actions build with provenance and attach one skill bundle per host and the npm package. The tag is created by a human.

**US-O6 (MUST, M24): Contributor path.** Given the README, then a contributor can add a hobby in one Markdown file and see CI results. At least 10 good-first-issue drafts exist.

**US-O7 (MUST, M24): Docs.** Given `docs/`, then each of the three host adapters, the Telegram setup, privacy, supply-chain and hosting pages exist and have been checked against the product.

### 9.10 Non-functional requirements

- **Performance (estimates):** each tool call under 200 ms locally. `get_card` under 500 ms on hosted.
- **Accessibility:** WCAG 2.2 AA for the web. Contrast values per section 10.2. Reduced-motion support. Lighthouse accessibility 95 or higher (estimate target from the handoff). Layout works at 320 and 390 px, and at 200% text zoom.
- **Fonts (PR-8):** Fraunces, Figtree and Caveat are self-hosted with `next/font/local`. No Google CDN and no other font CDN at runtime. This is checked in M10.
- **Reliability:** `due` and `ack` survive restart. Idempotent. No message is sent twice.
- **Portability:** Node 22 LTS or newer, Linux and macOS. Windows through WSL or Docker. Circuit Dev confirms (section 19).
- **Privacy:** section 11. **Security:** section 12.
- **Cost:** hosted spend stays within the $100 a month cap (section 14).
- **Language:** English first. All copy is in one file, ready for translation.

---

## 10. Design (Direction A "Sunday Card", D1)

Inputs, now landed: `design/DESIGN-HANDOFF.md`, `design/style-spec.md`, `design/critique.md`, `design/ASSETS-LICENSE.md`, `design/screens/`, plus the Phase 1 `directions.md`, `research.md`, `estimate.md` and mocks. This section plus those files are the binding spec for hosted web and for shared copy. Do not build web screens before the skill and bot work.

Screen inventory (handoff §2): s01 to s23 (web, v0.1) and c01 to c04 (Telegram and plain text, v0.1). Contact sheets are in `design/screens/`. The handoff has no account, plan or "Save your card" paid screens. Those are a new Designer item (section 19).

### 10.1 Principles that bind every surface

- The weekly **card** is the atomic unit. It survives as 3 Telegram buttons and as plain text.
- **Not this week** is as prominent as **I'm in**. The three card actions are identical in size and weight. Colour is the only emphasis.
- No red, and no loss language. Rest weeks are neutral, equal-weight marks. Skip any week. Nothing to make up.
- Chat is an escape hatch, never the home screen.
- Kids appear only as age bands. Art is abstract.
- Mobile-first at 390 px. Touch targets 44 px or more. Primary buttons are 52 px high.
- Meaning is never colour alone. Partner sharing is not an MVP screen (D16).

### 10.2 Tokens (from `style-spec.md`; these replace the Phase 1 pine and clay palette)

| Token | Hex | Role |
| --- | --- | --- |
| paper | `#F6EFE2` | page background |
| card | `#FFFBF3` | card, sheet, input surface |
| ink | `#2A2420` | text, 2 px outlines, hard shadows |
| muted | `#6B5E54` | secondary text on paper or card only |
| kiln | `#A8432D` | primary button fill, links, Caveat notes |
| kiln-deep | `#8C3622` | pressed primary |
| pine | `#2E5E4E` | secondary accent, selected tile, suggested lines |
| marigold | `#E9B44C` | selected chip, stamps, art (fill only) |
| sage | `#BFD3B6` | art fill, stamp |
| blush | `#F2C9B8` | art fill, stamp |
| sand | `#E4D8C3` | quiet chip or fill |
| note-bg | `#FFF1DC` | gentle callout |
| focus | `#245D8C` | focus ring, always with a 2 px paper gap |
| clay | `#C8553D` | **art only, never behind text** (ink 3.52 and card 4.22 both fail) |

Approved text pairings and ratios are in `style-spec.md` §1. Banned: muted on sand, ink on kiln, any text on clay, and marigold or sage as text or as the only boundary. Every fill carries a 2 px ink outline. There is no red token. Destructive actions use an ink fill.

**Type**

| Role | Font | Size / line | Weight |
| --- | --- | --- | --- |
| Display / H1 | Fraunces, SOFT 50 | 30 / 1.1 (landing 34) | 600 |
| H2 (card title) | Fraunces | 24 / 1.12 | 600 |
| H3 | Fraunces | 18 / 1.2 | 600 |
| Body | Figtree | 15 / 1.4 | 400 to 500 |
| Small / meta | Figtree | 13 to 14 / 1.4 | 500 to 700 |
| Button | Figtree | 16 | 700 |
| Margin note | Caveat | 22 to 24 / 1.05 | 500 |

Caveat rules: at most one note per screen, about 6 words, lowercase, kiln on paper, card or note-bg. It never carries information alone, and never sits inside buttons or forms. Use `aria-hidden` only if the line repeats on-screen text.

Card style: 2 px ink border, 26 px radius, hard shadow `6px 6px 0 ink`. Button radius 16, shadow `3px 3px 0 ink`. Spacing, motion and component states follow `style-spec.md` §3 and §4.

**Fonts (PR-8).** All three families are open (OFL) and **must be self-hosted** with `next/font/local`. No Google CDN, and no other font CDN, at runtime. Replace any v1 `next/font/google` usage. This is a done criterion of M10. No Nestling assets, fonts or copy carry over.

### 10.3 Voice and tone (tested)

- Warm, plain, a little cheeky. Short sentences. No guilt, no pressure, no hype.
- The check is a case-insensitive scan over `content/copy`, hobby files and core output.
- **Forbidden in product copy:** "missed", "failed", "failure", "streak", "behind", "lazy", "overdue", "you should", "you must", "don't forget", "in a row", "falling off", "back on track", "goal crushing", "productive", "that's allowed", "count against", "fine counts", "again?", and "only X of Y".
- The word "streak" stays on this list so CI can catch it. User-facing docs and copy use "Skip any week. Nothing to make up." instead of naming a run of weeks.
- Rest weeks are called "rest weeks". A skipped card is never a failure or a miss. Do not count skipped weeks anywhere.
- No medical, weight, income or productivity claims. No red. No stacks of exclamation marks.
- Each hobby file also passes the check, including safety notes (rephrased kindly, not in alarm words).
- The list lives in `content/copy/tone.yaml`. The copy deck in `DESIGN-HANDOFF.md` §4 is the source for `en.yaml`.

### 10.4 Components

`Card`, `ActionBar` (primary, secondary, destructive, ghost), `HobbyTile`, `MarginNote`, `Stamp`, `TabBar` (**This week**, **Shelf**, **You**), and `MemoryChip`.

Primary buttons are 52 px high. Other targets are 44 px or more. Stamps: filled means tried; dashed plus the word "rest"; this week is a dashed ink outline. MemoryChip says "I'll remember: {note}." with **Undo** and **Edit** after an explicit save.

- **MemoryChip and D10.** Notes are saved only when the user explicitly saves. The chip proposes, and a tap confirms. Deletion shows Undo. The hosted demo shows a persistent banner: "Demo: please do not enter personal details."
- "Ask buddy" and "You two" / partner sharing are Later (D16). They are not in this MVP.
- The optional nickname lives in Settings (D18). Calendar connect is not in the MUST flow (section 7.2).

### 10.5 Signature interaction

"Deal and Pass": the card is dealt onto the screen (about 280 ms settle, small rotation). The first hosted web release is **tap-only** (D19). The three actions are **I'm in**, **Swap it**, and **Not this week**. Tap **Not this week** and the card tucks back, with one margin note. Reduced motion uses a cross-fade. Swipe (right for I'm in, left for Swap it) is deferred.

### 10.6 Chat surfaces

- Telegram card message: optional family-art image, title, short why, slot and minutes, 3 buttons in one row (or one per row if labels are long). Remove the keyboard after a tap and echo the choice.
- Plain-text fallback: "Reply 1 for I'm in, 2 for Swap it, 3 for Not this week."
- The 3-button cap applies to card actions and other product messages. The onboarding hobby picker may show up to 8 buttons (D15).
- `/stop`, `/pause` and `/forget` always work. `/pause` offers 1, 2 or 4 weeks.
- SMS and WhatsApp are LATER. WhatsApp bans general AI assistants (YT-1 §3.4), so it is not planned.
- In-chat UI inside Claude or ChatGPT is not required. Text and buttons suffice. The Designer may still say if a card widget is worth it (section 19).

### 10.7 Assets

- **Card and tile art** is the eight original family-art SVGs in `design/assets/family-art/`. They are not AI-generated. Flat fills, a 3 px ink outline, and a hard shadow. They must look different from Nestling's soft paper-cut style. See `screens/nestling-distinctness.png`.
- Higgsfield images (hero, onboarding, empty states) stay on the landing page, onboarding and empty states only. They are Apache-2.0 (D21), with the terms-required notices in `NOTICE` and `design/ASSETS-LICENSE.md`.
- Designer spend, recorded in `ASSETS-LICENSE.md`: 5.55 of the 8.75 credit cap, on 2026-12-05. Balance after: 100.30 credits. Further spend needs Abhishek's go.
- Keep original PNGs and job ids. Do not strip provenance metadata.
- README demo clip: recorded from the real bot. No further spend.
- App icon and OG image are not required for v0.1.0.

---

## 11. Data and privacy

Product requirements, not legal advice. HG-2 is the legal review that confirms them.

### 11.1 What is collected, and defaults

| Data | Why | Where | Default |
| --- | --- | --- | --- |
| Onboarding answers (Q1 to Q4) | Choose a card | Store | Defaults in section 8.2 if skipped |
| Kids' age bands (No kids, 0-2, 3-5, 6-9, 10-12, 13+) | Filter cards | Store | Empty |
| Button answers and card actions | Rank, shrink, shelf | Store | None |
| Saved notes (280 characters or fewer) | The user asked | Store | None |
| Consent record | CASL and PIPEDA | Store | None |
| Telegram chat id | Deliver messages | Store, bot and hosted only | None |
| Email | Account only (paid tier from v0.1, remote MCP later) | Accounts table | Not collected on S1, S2 or the web demo. Not asked before the first card |

**Never collected:** child names, birthdays, photos, location, contacts, calendar content, conversation text, payment data (the billing provider holds it).

### 11.2 Rules

1. **Explicit-save only** (section 8.7).
2. **Kids appear only as age bands.** There is no field for a child's name or date of birth. Free-text notes may contain anything the user types, so the note UI says "Please don't add children's names".
3. **No model sees personal data** (section 6.8).
4. **The user can see, export and delete everything** (`list_saved`, `export`, `delete_all`, `/saved`, `/export`, `/delete`).
5. **Data stays in the user's store** for S1 and self-host S2. We receive nothing.
6. **Hosted data** lives in our Convex deployment, in one region (D29). Convex offers US East, Europe (Ireland), Asia Pacific (Sydney) and Canada (Central), and the region cannot be changed after creation (https://docs.convex.dev/production/regions, fetched 2026-12-06). Proposal DP5 is Canada (Central). HG-2 confirms it, as Canadian residency is a legal question.
7. **Retention.** Active profiles stay until deleted. Inactive hosted profiles get one email or message after 12 months, then are deleted at 13 months (estimate, legal to confirm).
8. **Telemetry** is opt-in, anonymous and listed in `docs/privacy.md` (A6).
9. **Under-age users.** Hosted terms say the service is for adults. Kids' data means age bands about the user's children only. Gemini's terms for under-18 data and COPPA, OPC and PIPEDA questions go to HG-2 (YT-2 §9.3, YT-1 §2.6).

### 11.3 Consent and messaging (CASL)

- Messages need an express opt-in tap (Q4, or the Telegram consent button). The record stores the time.
- Every message channel has a one-step stop (`/stop`, a stop button, or the account page).
- Each channel's first message names the sender: "Joyslip, from Circuit Studio AI".
- Market Research supplies CASL wording pointers. Legal review confirms them (section 19).

---

## 12. Security and trust

### 12.1 Requirements

- **Secrets:** only in environment variables. Never in code, logs, tool output or examples. `.env.example` has names only. A secret scan runs in CI and a full scan runs on the seed.
- **Input:** every tool input is validated with a schema. Lengths are capped. Unknown fields are rejected.
- **Output:** text from users or listings is data. It is never put into prompts as instructions or into tool descriptions.
- **Tenant isolation:** every query is scoped by profile or account. Tests cover every tool (US-R2).
- **Rate limits and size limits** on the remote server and the bot.
- **Dependencies:** pinned, lockfile committed, audit in CI, few direct dependencies, no postinstall scripts (use `--ignore-scripts` in CI).
- **Logs:** no message text, no notes, no tokens. Error logs carry ids only.
- **Telegram:** the webhook checks Telegram's secret header. The bot token is never logged.
- **OAuth (Phase 2):** state and PKCE, short token life, revocation, scoped tokens. Circuit Dev picks the library.
- **Prompt injection:** the skill and tool descriptions tell the agent that card and listing text is content, not instructions. Tools never return content that tells the agent to call other tools.
- **Disclosure:** `SECURITY.md` names contact@circuitstudio.ca, a 3 business-day acknowledgement (estimate) and safe-harbour wording for good-faith reports.

### 12.2 Trust promises (shown on the README and the site)

1. One card a week. At most 4 messages. Skip any week.
2. We store only what you answer or choose to save. You can see and delete all of it.
3. No ads. No selling data. Skip any week. Nothing to make up.
4. The skill runs no scripts and downloads nothing.
5. Pricing lives only on our own site, never in your assistant.

### 12.3 Commercial text policy (D9, D33)

- No tool, Telegram message, button, skill text or assistant instruction contains a price, plan, upgrade, trial, discount or sponsor mention. This covers the hosted Telegram bot too.
- Only the account and plan pages on our own site, and email receipts, may show them. A visitor reaches them after the first card, never before it.
- The one lapse notice (US-B7) names no price and links to the account page.
- A CI test scans fixtures and user-visible strings for commercial terms (`price`, `$`, `upgrade`, `subscribe`, `premium`, `trial`, `discount`) outside `apps/web/account`.


---

## 13. Open-source requirements

### 13.1 Licence and ownership (D2 to D5, D21)

- **Code:** Apache-2.0. `LICENSE` is the unmodified standard text.
- **Copyright:** Circuit Studio AI Inc. `NOTICE` carries the copyright line and any third-party notices.
- **Contributions:** DCO. Every commit has `Signed-off-by: Name <email>`. CI fails without it. No CLA.
- **Trademark:** `TRADEMARK.md` says the name and logo are not licensed by Apache-2.0 (section 6 of the licence). It allows plain reference to the project and forbids look-alike names on registries. The name check is open (section 19).
- **Images and other assets:** Apache-2.0, the same as the code (D21). Family-art SVGs are original work under that licence. Higgsfield Outputs carry the extra notices required by Higgsfield's terms (section 13.1a). There is no separate licence for assets.
- **Hobby content:** Apache-2.0, the same as the code and assets (D25). There is one `LICENSE` for code, assets and content. No separate content licence file.
- **Third-party:** a licence check in CI blocks GPL-family and unknown licences in the dependency tree.
- **Fresh repo (D3):** no v1 history, code or secrets. The v1 repo stays private and untouched. A human creates the new repo and its first push.

### 13.1a Higgsfield notices (re-read 2026-12-05)

Source: https://higgsfield.ai/terms, last updated 23 October 2026. Product fetched and read the current page on 5 December 2026.

These lines apply only to Higgsfield Outputs (the hero, onboarding and empty-state PNGs). They go in `NOTICE` and stay documented in `design/ASSETS-LICENSE.md`. They are terms limits on those files, not a second licence.

Required by the Terms (confirmed):
- Do not use those Outputs, or data derived from them, to train, fine-tune or distill a machine-learning model, and do not allow a third party to do so (§5.2(iv)). Also do not use them to improve a product that competes with Higgsfield (§5.1(iii)).
- Do not represent those Outputs as human-generated (§5.2(xi), §11.7).
- Disclose that they are AI-generated where the law requires it (§5.5, §11.7).
- Do not remove, alter or obscure provenance marks Higgsfield applied (§5.5, §6.4). Keep the embedded `hf-job-id` metadata.

Not confirmed as required by the Terms themselves:
- A public "Generated with Higgsfield" credit. §11.8 requires attribution only where Higgsfield's documentation or brand guidelines say so. Those docs were not re-verified here. Circuit Dev checks them (section 19). Until then, `ASSETS-LICENSE.md` keeps the factual inventory (model, job ids, credits) as our record, not as a claimed terms duty.

### 13.2 Files at the repo root

| File | Content |
| --- | --- |
| `README.md` | One-line promise, a 30-second demo clip, install per host, Telegram quickstart, trust promises (12.2), the 7-point pre-install check, links |
| `LICENSE`, `NOTICE`, `TRADEMARK.md` | Section 13.1. `LICENSE` covers code, assets and content (D21, D25). `NOTICE` includes the Higgsfield-required lines in 13.1a |
| `CONTRIBUTING.md` | How to add a hobby, run tests, DCO sign-off with `git commit -s`, the AI-assisted contribution rule (a human signs off and reviews) |
| `CODE_OF_CONDUCT.md` | Contributor Covenant 2.1 (text checked in M0) |
| `SECURITY.md` | Contact contact@circuitstudio.ca, supported versions, response times, safe harbour |
| `AGENTS.md` | Rules for coding agents: section 15 |
| `CHANGELOG.md` | Keep a Changelog format |
| `.env.example` | Names and safe placeholders only |

### 13.3 Environment variables

| Name | Use | Phase |
| --- | --- | --- |
| `JOYSLIP_HOME` | Data folder for the local store (default `~/.joyslip`) | 1 |
| `JOYSLIP_STORE` | `sqlite` (local skill and self-host) or `convex` (hosted) | 1 |
| `CONVEX_DEPLOYMENT`, `NEXT_PUBLIC_CONVEX_URL`, `CONVEX_DEPLOY_KEY` | Convex deployment settings. Names follow Convex docs. Circuit Dev confirms them. Secrets live in the host and Convex dashboards only | 1 |
| `TELEGRAM_BOT_TOKEN` | From BotFather | 1 |
| `TELEGRAM_MODE` | `polling` or `webhook` | 1 |
| `TELEGRAM_WEBHOOK_SECRET` | Header check | 1 |
| `PUBLIC_BASE_URL` | Webhook and OAuth callbacks | 1 |
| `TELEMETRY` | `off` (default) or `on` | 1 |
| `AI_ENABLED` | Kill switch, default `false` in v0.1.0 | 3 |
| `AI_PROVIDER`, `AI_MODEL` | `gemini`, `openrouter`, `ollama`, `mock` | 3 |
| `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `OLLAMA_URL` | Provider settings | 3 |
| `AI_DAILY_CALL_CAP` | Hard daily limit | 3 |
| `OAUTH_ISSUER`, `OAUTH_CLIENT_*`, `SESSION_SECRET` | Accounts and OAuth | 2a |
| `BILLING_PROVIDER`, `BILLING_*` | Subscription, provider chosen under DP4 | 1 |
| `LISTINGS_DATA_DIR` | Ingested listing files | 2b |

### 13.4 Distribution (all submissions are human actions)

- **Per host:** a skill bundle on GitHub releases, a listing on each host's registry, and adapter docs. Slugs are reserved by a person.
- **npm:** one package for the MCP server and CLI, published only by the release workflow with provenance.
- **Claude directory (Phase 2a) and ChatGPT app directory (Phase 2b):** the builder prepares the pack and drafts. Abhishek submits.
- **Launch kit (M24):** drafts of a README hero, a launch post, a registry description per host, and a demo storyboard. Nothing is posted by the builder.
- **Good first issues:** at least 10 drafts, each one small hobby or one doc fix.

### 13.5 Beta

- 10 parent households plus 5 dev-parents, recruited by Abhishek (open item, section 19).
- Beta runs on the self-host bot or the skill. It does not use hosted services, because hosted launch is gated (section 14).
- Beta guide and feedback form drafts are part of M24. Sending them is a human action.

---

## 14. Hosting budget and launch gates

### 14.1 Budget

The cap is **$100 a month** for every hosted service combined (D7, D31). The allocation and the Convex plan fit are in section 3.3.

Budget fit per hosted milestone:

| Milestone | Services | Line items used |
| --- | --- | --- |
| M12 | Hosted web app on the web host, with Convex functions and data | Web host $25, Convex $25 (Professional before real family data), other $10 |
| M15 and M17 | Adds the Telegram webhook and the weekly cron on Convex. Billing goes live | No new line. Convex usage above the included amounts is billed extra. Optional model $20 with the call cap on |
| M28 | Adds the remote MCP routes to the same Convex deployment | No new line. If it needs more, stop and ask |

If one plan cannot carry the load, Circuit Dev raises it before the milestone starts. The builder does not sign up for anything.

### 14.2 Hosted launch gates

**No hosted service goes live, including a demo with no data, until every gate below is closed.** Since v1.4 the hosted launch is the main v0.1 product, so these gates sit on the path to the first dollar. Starting HG-1, HG-2 and HG-6 now is the fastest way to revenue.

| Gate | What | Owner | Blocks |
| --- | --- | --- | --- |
| **HG-1** | A named hobby safety reviewer. They review every launch hobby file and the safety notes (heat, blades, water, small parts, age bands) | Abhishek | Public v0.1.0 release, and the hosted launch (M12, M17) |
| **HG-2** | A legal review of children's data: COPPA, the OPC Children's Privacy Code, PIPEDA, CASL, and Gemini's under-18 terms. The review also fixes the hosted region (DP5), retention and terms | Abhishek, with counsel | Any hosted launch, including accounts and billing |
| HG-3 | A person provisions each hosted account (Convex, web host, domain, Telegram bot), sets billing alerts and holds the credentials | Abhishek | Any deploy |
| HG-4 | A paid Gemini tier, or the model layer is off | Abhishek | Hosted model use |
| HG-5 | A full gitleaks scan of the seed, and a quick trademark check on Joyslip | Abhishek, Circuit Dev | Public repo creation |
| HG-6 (new in v1.4) | A person opens the billing account, sets up taxes, and adds terms, refund and cancellation wording. Counsel reviews the terms | Abhishek, with counsel | Taking any payment (M16, M17) |

HG-1 and HG-2 are the two blocking open items. Self-hosted use and local skills do not touch hosted data. They still need HG-1 for the public release, since the hobby text is ours.

### 14.3 Release gates

- **Hosted launch (M0 to M17, DP6):** all hosted MUST stories pass. HG-1, HG-2, HG-3 and HG-6 closed, and HG-4 if a model is on. A human makes a first test purchase and a refund. The budget check passes.
- **v0.1.0 open-source release (M0 to M24):** all MUST stories pass. HG-1 and HG-5 closed. M19 to M21 verified on all three hosts. A human cuts the tag.
- **v0.2 (M25 to M28):** HG-2, HG-3 closed. Directory checklist has no gaps. Abhishek submits to the Claude directory. M28 goes live only with the budget check.
- **v0.3 (M29 to M30):** source terms for listings cleared. ChatGPT submission by Abhishek.
- **LATER (M31):** the model wording layer, with HG-4.

---


## 15. Rules for the builder (OpenClaw)

1. **No main-branch merge, release tag or deployment without explicit go.** Owner approved implementation branches and PR publication on 2026-12-06. That exception does not authorize spend or releases.
2. **Never submit** to a registry, a directory or an app store. Prepare drafts.
3. **Never spend money or credits.** No paid APIs, no sign-ups, no provisioning, no Higgsfield, no Gemini keys.
4. **Never contact anyone.** No email, no posts, no messages, no issue comments.
5. **Never create an account.** Never store a secret in the repo.
6. **One milestone is one small pull request**, with the done criteria checked in the description.
7. **Verify, never invent.** Every host command, config key and API field comes from that host's own docs. If unseen, write UNVERIFIED in the doc.
8. **Cite or label.** A market number in docs needs a source or the word "estimate".
9. **Sentences of 25 words or fewer** in docs, copy and prompts.
10. **No scripts in the skill.** No product logic outside `packages/core`.
11. **DCO.** Use the configured organization identity and sign-off documented in `CONTRIBUTING.md`, as approved by the owner on 2026-12-06. Never invent a personal identity. Human contributors sign their own commits.
12. **Stop and ask** when a milestone needs a decision, a cost, or any item in section 19.
13. **Keep this PRD current.** If a milestone changes the plan, edit the PRD in the same pull request and add a changelog line.

---

## 16. Metrics

Primary: **revenue from non-developer parents** (D26). Secondary: **2,000 GitHub stars and 300 weekly active buddies at 180 days** (YT-1 §5). Everything below the targets is an estimate. No market number is invented.

### 16.1 Revenue metrics (primary)

All revenue targets are Product estimates. Abhishek confirms them once DP1 and DP2 are decided. "Days from paid launch" counts from the day the first payment can be taken.

| Metric | How it is counted | 30 days | 90 days | 180 days | Basis |
| --- | --- | --- | --- | --- | --- |
| Paying users (active plans) | The billing provider's count | 10 | 50 | 125 | Estimate. 50 at 90 days is the v1.3 placeholder. 125 is a linear quarter of YT-1's 500-household 24-month estimate (YT-1 §2.3) |
| Monthly recurring revenue at about $5 a plan | Paying users times price | $50 | $250 | $625 | Arithmetic on the estimates above. The price is an estimate (DP1) |
| Time to first dollar | Days from paid launch to the first successful payment | 14 days or fewer | | | Estimate. Also track calendar days from M0 start to first dollar, with no target |
| Free-to-paid conversion | Share of first-card users who start a plan within 30 days | TBD | TBD | TBD | No benchmark is sourced. YT-1 §2.3 reuses a study that assumes 10% would ever pay. That is an estimate, not a benchmark |
| Paid retention | Share of paying users still paying at month 2 and month 3 | TBD | TBD | TBD | No benchmark is sourced. Market Research supplies one (section 19) |
| Hosted cost per paying user | Monthly hosted bill divided by paying users | Report | Report | Report | Compared with the $100 cap |

- **Break-even on the cap:** at about $5 a plan, 20 paying users cover $100 a month, before payment-processor fees (arithmetic on an estimated price). Fees are not researched here.
- **Revenue at scale:** 500 paying households at about $5 a month is about $30,000 a year (estimate). YT-1's SOM of about $90,000 used $15 a month (YT-1 §2.3).
- **First-card volume** is counted from hosted events (counts only, no ids that link to a person). It is the top of the funnel.
- **Source tags:** each outreach link carries a channel tag, so we count first cards and plans by channel (section 16.6). Tags carry no personal data.

### 16.2 OSS adoption targets (secondary)

| Metric | 30 days | 90 days | 180 days | Basis |
| --- | --- | --- | --- | --- |
| GitHub stars | 500 (floor 150) | 1,200 | **2,000** | Target from YT-1 §5. Interim path is Product's estimate |
| Forks | 25 | 60 | 100 | Estimate |
| Contributors with a merged pull request | 3 | 8 | 15 | Estimate |
| Weekly active buddies (WAU) | 40 | 120 | **300** | Target from YT-1 §5. Interim is estimate |
| Skill installs, all hosts | 110 | 350 | 700 | Estimate, weighted by host reach (YT-1 §3.1) |
| of which OpenClaw | | | about 400 | Estimate |
| of which Hermes Agent | | | about 250 | Estimate |
| of which nanobot | | | about 50 | Estimate |

Market Research supplies fork-rate and retention benchmarks (section 19). These numbers are replaced when they do.

### 16.3 How we count without spying

- **WAU:** a buddy is active in a week if it has a check-in or a card action. Counted from opt-in telemetry on the self-host bot, the `share_stats` census, and counts on hosted. The skill and local server send nothing.
- **Paying users and revenue:** from the billing provider, and from the account counts in US-B9.
- **Skill installs (proxies):** per-host bundle downloads on GitHub releases, npm downloads of the MCP package, and a census thread where users paste `joyslip_share_stats` output. Proxies undercount. We say so.
- **Stars and forks:** from GitHub.
- **Phase 2 metrics:** directory-listed status and weekly active remote connections.

### 16.4 Retention

- Beta target: 30% of beta households still checking in at week 8 (YT-3 beta goal).
- Public estimates: 20% at week 4 and 12% at week 8 of buddies that finished onboarding.

### 16.5 Guardrails

- **Skips are never failures.** No dashboard reports skip rate as bad. A skip is a normal answer.
- **Kindness pulse:** one optional question each month, "Did this feel kind?" The target is 80% yes (estimate).
- **Cost per active user** on hosted, against the $100 cap (section 14).
- **Nudge cap:** zero periods with more than 4 messages.
- **Privacy:** zero personal data found outside the explicit-save list in any audit.
- **No revenue pressure in the product:** no price, plan or upgrade text outside the account and plan pages (section 12.3).

### 16.6 Acquisition channels for non-developer parents (GTA first, then Canada)

Rank is Product's estimate of speed to first dollar. Evidence comes from `research/market-research.md` (YT-1) where it exists. Where YT-1 has none, the row says so. No channel has measured results yet. Outreach, posts and messages need Abhishek's go (section 15 rule 4).

| Rank | Channel | Why it may be fast | Evidence | Status |
| --- | --- | --- | --- | --- |
| 1 | Beta households and Abhishek's own network in the GTA | Warm contacts convert first. The beta plan already recruits 10 parent households (section 19) | Plan only. No result yet | Needs Abhishek's go and HG gates |
| 2 | Parent communities on Reddit and local parent groups, where rules allow it | Parents already ask about hobbies and time there (YT-1 §2.1, r/Parenting and r/toddlers threads) | Demand signal is sourced. Channel performance was "not measured" (YT-1 §4.2) | Market Research tests. Read each group's rules first |
| 3 | The no-data demo link, shared parent to parent | One tap shows value with no sign-up (US-H5). Partner sharing itself is Later (D16), so this is a plain link | None. Product judgment | Estimate |
| 4 | Abhishek's X account, with a 30-second demo thread | Cheap to run. Reach is small: 608 followers, so it depends on reposts (YT-1 §4.2) | Sourced follower count | Needs Abhishek's go |
| 5 | Toronto Recreation and Toronto Public Library tie-ins | Local, trusted places that parents already use. Listings come in M29 (YT-1 §4.5) | Toronto has 465,815 families with a child at home, 2021 census (YT-1 §2.3). Partner interest is untested | Later. Outreach needs Abhishek's go |
| 6 | Product Hunt, after the paid tier is live | YT-1 lists it as "later", for the hosted parent version (YT-1 §4.2) | Not checked in YT-1 | After launch |
| 7 | School, daycare and prenatal-class newsletters and parent Facebook groups | Common places where parents hear about tools | **No evidence in YT-1.** An idea only | Market Research tests before any effort |

- **Copy anchor for outreach:** 46.8% of Canadians aged 25 to 54 rated free-time satisfaction low in Q3 2024 (YT-1 §2.1, Statistics Canada). Use it with the approved tone (section 10.3).
- **CASL:** do not send unsolicited commercial messages or direct messages to parents. Posts in public groups must follow each group's rules. This is Product's reading. HG-2 counsel confirms it.
- **Dev-parent channels (secondary):** Hacker News, X, host-agent communities and GitHub trending stay as in YT-1 §4.2. They build trust and stars, not first revenue.
- **Spend:** none in v0.1. Paid ads need Abhishek's go.

---


## 17. Build plan: M0 to M31

Each milestone is one small pull request, built in order unless noted. A milestone is done when every done line is checked and CI is green. Section 15 applies to all of them.

The order follows OpenClaw's build order (D32): **core, then hosted web, then Telegram, then skill**, all on Convex for the hosted parts. Milestone numbers changed in v1.4. The old v1.3 numbers appear only in old changelog entries.

Release map: **v0.1 = M0 to M24** (MUST). The hosted launch with the paid tier can go live at **M17** (DP6). The open-source v0.1.0 tag waits for M24. **v0.2 = M25 to M28** (SHOULD, Claude). **v0.3 = M29 to M30** (SHOULD, ChatGPT and listings). **LATER = M31.**

### Phase A: core (M0 to M9, v0.1)

**M0: Fresh repo seed (local).**
- Scope: prepare the new repo content locally. Files: `LICENSE` (Apache-2.0 for code, assets and content, D21 and D25), `NOTICE` (Circuit Studio AI Inc., plus the Higgsfield-required lines in section 13.1a), `TRADEMARK.md`, `SECURITY.md` (contact@circuitstudio.ca), `CONTRIBUTING.md` with DCO, `CODE_OF_CONDUCT.md`, `AGENTS.md` (from section 15), a README skeleton and `.env.example`. Also `design/ASSETS-LICENSE.md` as the provenance record, a DCO check workflow, a secret-scan workflow, and `docs/` with this PRD and the architecture doc. No separate licence file for assets or for content.
- Areas: repo root, `.github/workflows/`, `docs/`.
- Done: US-O1, US-O2, US-O4. The intended GitHub name is `circuitstudioai/joyslip`. Nothing is pushed and no GitHub repo is created by the builder. A human creates it. A full gitleaks scan is clean. No file is copied from v1 except the `legacy/` snapshot, which is excluded from the build and checked in HG-5.

**M1: Monorepo scaffold and CI.**
- Scope: workspaces, TypeScript, lint, tests, CI, content and skill lint stubs, and ADRs 0001 to 0014 as short files. Also an empty `convex/` project skeleton with no deployment.
- Areas: root config, `packages/*`, `apps/*`, `convex/`, `docs/adr/`.
- Done: US-O3. CI runs on an empty skeleton. ADRs exist.

**M2: Store spike and contract tests.**
- Scope: the `Store` interface, the SQLite and Convex adapters, and one shared contract suite. Show that `packages/core` runs both in Node and inside Convex functions, with Web-standard APIs only.
- Areas: `packages/core` (interface), `packages/store-sqlite`, `packages/store-convex`, `convex/`.
- Done: US-C12. A one-page spike note records the cost of two adapters, the runtime fit (A10) and the usage on a dev deployment (A11). Circuit Dev confirms. Use a local or test setup where Convex supports it (UNVERIFIED). Otherwise a human creates a free dev deployment (HG-3). If the spike fails, the note says so and stops. Abhishek decides next.

**M3: Tool schemas, annotations, message object and fixtures.**
- Scope: zod schemas for every tool in section 6.4, titles and hints, the message object, error codes, golden fixtures, and `contracts/`.
- Areas: `contracts/`, `packages/core` types.
- Done: US-C9, US-C13, US-C11 (copy file stub with the tone list). The fixtures cover every tool and every error code.

**M4: Library, validator, tone check, copy and 12 hobbies.**
- Scope: hobby file format, compiler, `content check`, `tone.yaml`, `en.yaml`, 12 hobbies across 8 families, 3 Seasons.
- Areas: `content/`, `packages/core/library`.
- Done: US-C10, US-C11. Hobby files are marked "draft until HG-1". No safety claim is made in copy.

**M5: Core profile, tiles, ranker and card actions.**
- Scope: `save_profile`, `get_tiles`, `get_card`, `accept`, `swap`, `not_this_week`, `never_show`, `start_now`, `set_slot`, with the ranker from section 8.3.
- Areas: `packages/core`.
- Done: US-C1, US-C2. A fixed-clock test proves determinism. Tiles always show 8 distinct families.

**M6: Core slot, ICS, check-in, follow-up, Seasons and shelf.**
- Scope: `get_ics`, `checkin`, `choose_next`, `get_shelf`, Seasons, rest handling.
- Areas: `packages/core`.
- Done: US-C3, US-C4, US-C5. No message or output contains a forbidden word.

**M7: Saved notes, `list_saved`, export and `delete_all`.**
- Scope: `save_note`, `list_saved`, `delete_note`, `export`, `delete_all`, the export schema, and the on-disk audit test.
- Areas: `packages/core`, `contracts/`.
- Done: US-C7, US-C8. The audit test passes on both stores.

**M8: Core `due` and `ack`.**
- Scope: the tick, outbox, quiet hours, catch-up and cadence from sections 8.5 and 8.6.
- Areas: `packages/core/scheduler`.
- Done: US-C6. Property tests show no message is sent twice and none exceeds 4 per period.

**M9: MCP stdio server and thin CLI.**
- Scope: `packages/mcp` over stdio with every tool, and `packages/cli` that calls the same tool layer. `share_stats` and `health`.
- Areas: `packages/mcp`, `packages/cli`.
- Done: US-C14. An MCP client test lists tools and runs the fixtures.

### Phase B: hosted web, the first main product (M10 to M12, v0.1)

**M10: Hosted web first run and card.**
- Scope: the 4-screen flow, Deal and Pass, tokens from section 10.2. An anonymous session on Convex. No sign-up wall before the first card (D33). Free users see each new card when they open the app.
- Areas: `apps/web`.
- Done: US-H1, US-H2. Build from `design/DESIGN-HANDOFF.md` and `design/style-spec.md` (landed). Fonts are self-hosted with `next/font/local` (PR-8). No Google CDN. Tokens match section 10.2. Tap-only (D19).

**M11: Hosted web check-in, shelf, settings, PWA and no-data demo.**
- Scope: US-H3 to US-H5.
- Areas: `apps/web`.
- Done: those stories. The demo stores nothing.

**M12: Hosted web deploy on Convex (gated).**
- Scope: deploy the web app and its Convex functions, add the no-data demo URL, and write the runbook. No payments yet. A person provisions and deploys.
- Areas: deploy config, `convex/`, `docs/hosted-demo.md`.
- Done: HG-1, HG-2, HG-3 closed. A smoke test passes against the hosted URL. Usage is measured against A11.
- **Budget fit:** web host $25, Convex $25 (Professional before real family data), other $10. Total $60 or less, inside the $100 cap. The runbook records the real prices.

### Phase C: Telegram and the paid tier (M13 to M17, v0.1)

**M13: Telegram bot runtime, consent and onboarding.**
- Scope: grammY app in `apps/bot`, polling mode, consent, Q1 to Q3, pairing codes, SQLite. The handlers are written so the hosted webhook can reuse them.
- Areas: `apps/bot`.
- Done: US-T1, US-T2, US-T7. The bot uses the in-process tool layer. A fake Telegram client drives the tests.

**M14: Bot flows, commands, tick loop, webhook path and Dockerfile.**
- Scope: card message and buttons (I'm in, Swap it, Not this week), check-in, and commands. `/pause` offers 1, 2 or 4 weeks. `/forget` is included. Also the in-process tick, the reusable webhook handler, `/healthz`, Dockerfile and Compose (SQLite).
- Areas: `apps/bot`, `Dockerfile`, `docker-compose.yml`.
- Done: US-T3, US-T4, US-T5, US-T6. The container runs in polling mode. The webhook handler is a plain function that M15 mounts.

**M15: Hosted weekly buddy on Convex.**
- Scope: the Telegram webhook as a Convex HTTP action, and the weekly tick as a Convex cron. Also pairing from the web "Save your card" step, an entitlement check (a stub until M16), a call cap and a kill switch.
- Areas: `convex/`, `apps/bot`, deploy config.
- Done: US-B3, US-B4. Property tests show no message is sent twice and none exceeds 4 per period. No hosted deploy happens in this milestone.
- **Budget fit:** adds model $20 with `AI_DAILY_CALL_CAP` on, or no model. Total $80 or less plus the $20 buffer, inside the $100 cap.

**M16: Accounts, paid tier and billing on our own site.**
- Scope: account created after the first card (DP7), plan and account pages, subscribe, cancel, receipts, the entitlement config (DP2), lapse notice, and revenue counts. The billing provider comes from DP4.
- Areas: `apps/web/account`, `convex/`.
- Done: US-B1, US-B2, US-B5, US-B6, US-B7, US-B8, US-B9. HG-2 and HG-6 are closed first. The commercial-text CI test passes (section 12.3).

**M17: Hosted launch with the paid tier (gated).**
- Scope: deploy the Telegram webhook, the cron and billing to production. Write the runbook, the health checks and the billing-alert list. A person provisions, deploys and makes a first test purchase and refund.
- Areas: deploy config, `docs/hosted-demo.md`.
- Done: HG-1, HG-2, HG-3 and HG-6 closed, and HG-4 if a model is on. A smoke test passes against the hosted URL. This is the earliest point where revenue can start (DP6).
- **Budget fit:** web host $25, Convex $25, other $10, plus optional model $20. Total $80 or less plus the $20 buffer.

### Phase D: skill (M18 to M21, v0.1, secondary)

**M18: Skill package.**
- Scope: `skill/joyslip/SKILL.md`, adapters for three hosts (UNVERIFIED until M19 to M21), `capabilities.md`, the no-scripts lint, the validator run, and the small-model smoke prompts.
- Areas: `skill/`, CI.
- Done: US-S1, US-S2, US-S3. A bundle builds per host.

**M19: Host verification, OpenClaw.** Install on a clean OpenClaw, pinned to the release tag, from its docs. Done: US-S4 for OpenClaw. Version tested is recorded. Any failure is written into the adapter doc with the exact error text.

**M20: Host verification, Hermes Agent.** Same as M19. Done: US-S4 for Hermes.

**M21: Host verification, nanobot.** Same as M19. Done: US-S4 for nanobot.

### Phase E: content, telemetry and launch readiness (M22 to M24, v0.1)

**M22: Content to 30 hobbies and 10 Seasons.**
- Scope: grow the library. Files stay "draft" until HG-1 closes.
- Areas: `content/`.
- Done: US-C10 and US-C11 pass. The 30 files are ready for review by the safety reviewer. **Blocked from the release until HG-1 is closed.**

**M23: Opt-in telemetry and census.**
- Scope: opt-in counts for the self-host bot (hosted counts come from `events` and billing, section 16.3), `docs/privacy.md`, the census helper text. Default off (YT-2 Q12 advice is no endpoint at v0.1: the default build has no endpoint).
- Areas: `apps/bot`, `docs/`.
- Done: US-T8. A test proves no network call when telemetry is off.

**M24: Launch readiness.**
- Scope: README, per-host docs, Telegram setup, privacy, supply-chain and hosting pages, release workflow with provenance, 10 good-first-issue drafts, listing and launch-kit drafts, beta guide. The README includes the required AI-generated disclosure for Higgsfield images (section 13.1a). It does not add a Higgsfield credit line until Circuit Dev confirms §11.8.
- Areas: `docs/`, `.github/workflows/`, `README.md`.
- Done: US-O5, US-O6, US-O7, and the v0.1.0 release gate (section 14.3). **The tag is not created.**

### Phase 2a: v0.2 (remote MCP server, Claude)

**M25: Remote MCP server.**
- Scope: streamable HTTP transport, multi-tenant Convex, rate and size limits, tenant tests.
- Areas: `packages/mcp`, `packages/store-convex`.
- Done: US-R1, US-R2, US-R3.

**M26: Accounts and OAuth.**
- Scope: sign-in, token issue and revoke, consent screen, anonymous-to-account link. It reuses the account sign-in from M16. Circuit Dev picks the OAuth library on Convex and confirms it.
- Areas: `apps/web` (account pages), `packages/mcp`.
- Done: US-A1, US-A2, US-A3.

**M27: Claude directory pack (drafts only).**
- Scope: `docs/claude-directory.md` (every rule mapped to a test or file), policy 1.G tests, no-upsell tests, reviewer test account notes, a submission draft.
- Areas: `docs/`, tests.
- Done: US-R4, US-R5, US-A4. Abhishek submits. The builder does not.

**M28: Hosted deploy of the remote MCP server (gated).**
- Scope: add the MCP routes to the existing Convex deployment, update the runbook and the secrets list. A person deploys.
- Areas: `convex/`, `docs/hosted-demo.md`.
- Done: HG-1, HG-2, HG-3 closed. A smoke test passes against the hosted URL.
- **Budget fit:** no new service. It shares the Convex deployment. If it needs more, stop and ask.

### Phase 2b: v0.3 (ChatGPT app and listings)

**M29: Local listings tool.**
- Scope: `search_listings`, ingest format, Toronto Recreation and Toronto Public Library adapters from official sources, provenance, sanitizing.
- Areas: `packages/core/listings`, `packages/mcp`.
- Done: US-L1 to US-L4. The source terms check is closed first (section 19). No scraping without it.

**M30: ChatGPT app pack (drafts only).**
- Scope: the app manifest and docs per the official Apps SDK docs, read from the source and not a mirror. Tests for tool hygiene. A submission draft.
- Areas: `docs/`, `packages/mcp`.
- Done: the pack maps each rule to a test. Unverified items are marked. Abhishek submits.

### LATER

**M31: Optional model wording layer.**
- Scope: `packages/llm`, the prompt for the "why" line, validation, the kill switch.
- Areas: `packages/llm`.
- Done: US-H6. A mock provider covers the tests. No real key is used by the builder.

---


## 18. Risks

| # | Risk | Effect | Response |
| --- | --- | --- | --- |
| R1 | Skill supply-chain abuse (look-alike slugs, malicious updates) | Trust loss | Section 6.10. No scripts. We reserve slugs. Pinned installs |
| R2 | Host docs or commands change or differ from YT-2's notes | Install fails | M19 to M21 verify. Unseen commands are marked UNVERIFIED |
| R3 | Unsafe hobby text (heat, blades, water, small parts, age bands) | Harm to a child | HG-1 reviewer. Safety notes required. Kid filters |
| R4 | Children's data rules (COPPA, OPC, PIPEDA, CASL, Gemini under-18) | Legal exposure | HG-2 blocks any hosted launch. Age bands only. No model sees personal data |
| R5 | Claude or ChatGPT directory policy changes, or our 1.G reading is wrong | Rejection | M27 checklist. Circuit Dev and Market Research re-read the sources. Abhishek submits |
| R6 | A memory bug stores more than the user chose | Policy and privacy breach | The audit test in US-C7. `list_saved` shows all |
| R7 | Hosted costs exceed $100 | Money | Section 3.3 allocation and Convex plan fit, call cap, kill switch, billing alerts |
| R8 | Tone slips into guilt | Brand harm | Tone check in CI. Human review of copy |
| R9 | Two adapters (SQLite and Convex) cost too much, or the core does not run in Convex | Delay | M2 spike. If it fails, stop and ask Abhishek. Postgres does not come back without a decision |
| R10 | Stars and WAU targets are too high | Missed target | Interim estimates and a floor. Market Research benchmarks replace them |
| R11 | A weekly nudge is felt as nagging | Churn | 4-message cap. Quiet hours. One follow-up. `/stop` |
| R12 | A later trademark conflict on Joyslip | Rename or qualify before launch | YT-6 found no exact CIPO or Trademarkia slug hit, but it was not a full clearance. Abhishek runs a quick check before public launch (section 19) |
| R13 | DCO needs a human signature but agents write the code | Process stall | Section 15 rule 11. Abhishek names the identity |
| R14 | Listings data terms disallow reuse | M29 blocked | Terms check first. The product works without it |
| R15 | The old Vercel site and the private v1 repo could confuse the OSS launch | Confusion | PR #1 is merged. The site stays as is until Circuit Dev archives the old repo |
| R16 | HG-1, HG-2 and HG-6 now gate the main launch, so a slow review delays the first dollar | Delayed revenue | Start the gates now. Section 14.2. Self-host and skill work continue meanwhile |
| R17 | Convex lock-in, or limits in its runtime or terms (A9, A10) | Rework | Store interface, SQLite adapter and `joyslip_export` keep the core portable. The spike checks the runtime. Circuit Dev reads the terms |
| R18 | The price or the paid scope is wrong. About $5 a month and the scope are estimates and proposals | Low conversion or churn | DP1 and DP2. Track conversion and retention (section 16.1). Scope lives in one file (US-B8) |
| R19 | Parent channels are unproven, since YT-1 measured none | Slow acquisition | Section 16.6. Market Research tests channels. Source tags count results |

---

## 19. Open items by owner

Every item here is a true open item. No PENDING tags remain elsewhere in this PRD.

### Closed in v1.4

- **D26 and D27.** The primary goal is the fastest revenue, from non-developer parents. P2 is primary and P1 is secondary.
- **D28.** v0.1 ships the hosted web app and the hosted Telegram weekly buddy, with the earliest viable paid tier. The self-host bot and the skill stay in v0.1. Remote MCP stays later.
- **D29 and D30.** Convex replaces Postgres for every hosted part. Supabase Pro is cancelled.
- **D31 and D32.** The $100 cap stays. Milestones are renumbered to M0 to M31.
- **D33.** The core rules stay.

### Closed in v1.3

### Closed in v1.2

- **D21.** Images and other assets are Apache-2.0, the same as the code. The earlier separate-licence proposal for assets is dropped. The asset-licence item is removed from Abhishek's open list.

### Closed in v1.1

- **D12.** The IP check is dropped. Abhishek confirmed his OpenTable agreement allows external projects.
- **PR #1** is merged. The old Vercel Hobby site stays as is until Circuit Dev archives the old repo.
- The YT-4 Phase 2 handoff has landed (`DESIGN-HANDOFF.md`, `style-spec.md`, `critique.md`, `ASSETS-LICENSE.md`, screens). M10 can start from those files.
- MemoryChip propose-then-confirm is specified in the handoff and adopted in section 10.4.
- The nickname stays optional and skippable in Settings (D18). The default no-slot check-in stays Thursday 19:00.

### Abhishek, decisions needed now (new in v1.4)

Section 3.4 has the proposed defaults.

1. **DP1: the price.** About $5 a month is an estimate.
2. **DP2: the paid-tier scope.** Default: the Telegram weekly buddy and a synced account are paid. The web app is free.
3. **DP3 to DP7:** trial, billing provider and tax, Convex plan and region, launch order (hosted at M17 or one combined launch), and the sign-in method.

### Abhishek, blocking

1. **HG-1: name the hobby safety reviewer.** Blocks public v0.1.0 and the hosted launch.
2. **HG-2: commission the legal review of children's data** (COPPA, OPC Children's Privacy Code, PIPEDA, CASL, Gemini under-18 terms), with counsel. Also fixes region, retention and terms. Blocks any hosted launch, so it now blocks the main v0.1 product.
3. **HG-6: open the billing account, set up taxes, and approve terms, refund and cancellation wording.** Blocks taking any payment.


### Abhishek, other

3. **A quick trademark check on Joyslip before public launch** (HG-5). YT-6 (`research/name-ideas.md`) found no exact CIPO mark and no Trademarkia slug hit. npm, GitHub exact name, and App Store were clean in that check. It was not a full USPTO or common-law clearance. `research/name-check.md` still asks for a clearance search once a name is chosen.
4. A human creates the public GitHub repo `circuitstudioai/joyslip`. The builder does not.
5. The DCO sign-off identity for agent-written commits (section 15 rule 11).
6. Billing provider and price: see DP1 and DP4 above (about $5 a month is an estimate).
7. Further Higgsfield spend. Designer already used 5.55 of the 8.75 credit cap on 2026-12-05. Balance after: 100.30 credits. Further spend needs a go.
8. Create the Telegram bot with BotFather, and hold its token.
9. Provision and pay for hosted accounts within the $100 cap (HG-3): Convex (Professional before real family data), the web host, the domain and the Telegram bot. Choose a paid Gemini tier or no model (HG-4).
10. Telemetry endpoint. Circuit Dev advises none at v0.1 (YT-2 Q12).
11. Beta recruitment: 10 parent households and 5 dev-parents.
12. Reserve the `joyslip` slug on each host registry and the npm name `joyslip`.
13. Submit to the Claude directory and the ChatGPT app directory.

### Circuit Dev

16. The store spike (M2): SQLite and Convex, the core running in both runtimes (A10), and the ADR.
17. The account sign-in on Convex for the paid tier (M16, DP7), then the OAuth approach for Phase 2 (M26).
17a. Read the Convex terms and confirm that Free and Starter may carry a commercial product (A9). Measure real usage (A11).
17b. Confirm that grammY's webhook handler runs in a Convex HTTP action or Node action (section 6.9).
18. Verify install and config on OpenClaw, Hermes and nanobot (M19 to M21).
19. Signing and SLSA method for releases. No level is claimed until checked.
20. Hosting configuration within the $100 cap (ADR 0010).
21. Choose the small model for skill smoke prompts and set the pass bar.
22. Telegram first-message behaviour (the consent-first flow in US-T1).
23. Confirm the Claude policy 1.G reading in section 8.7 against the primary source.
24. Read the ChatGPT Apps SDK from official docs, not a mirror.
25. Confirm Node 22 and platform support.
26. Archive the old private repo when ready. The live Vercel Hobby site stays as is until then.
27. Verify whether Higgsfield's current developer documentation or brand guidelines require a public attribution line. The Terms (§11.8) require it only where those docs say so. Product re-read the Terms on 2026-12-05 but did not find those guidelines. If a credit is required, add it to `NOTICE` and the README in M0 or M24.

### Market Research

27. Local listings data source and its terms (blocks M29).
28. Directory install counts and plan availability for Claude and ChatGPT.
29. Benchmarks for fork rate and weekly retention (replace section 16 estimates).
30. CASL wording pointers for consent and stop messages.
30a. Test the acquisition channels in section 16.6, starting with parent communities. Report which rules allow posting.
30b. A benchmark for free-to-paid conversion and paid retention for a consumer subscription like this (section 16.1).

### Designer

31. Account, consent and OAuth consent screens (M26). Accounts and payments were out of this handoff.
31a. **New priority:** the account, plan and "Save your card" screens are needed before M16, so the paid tier can launch. The handoff left accounts and payments out.
32. A listing card for Phase 2b.
33. Say whether an in-chat card widget is worth building.
34. The demo storyboard. The README hero can use the landed hero art under Apache-2.0 (D21), with the Higgsfield notices in section 13.1a.
