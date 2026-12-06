# Joyslip: architecture, stack, repo and license recommendation (YT-2)

Author: Circuit Dev (principal software architect, Circuit Studio AI)
Status: DRAFT v1 for Abhishek, Product, Designer and OpenClaw
Written: Saturday 5 Dec 2026, America/Toronto (ET). All times below are ET unless marked UTC.
Revised: later the same day (ET), to fold in Market Research YT-1b (one remote MCP server with OAuth, directory listings, billing on our site, explicit-save memory) and Abhishek's decisions of 5 Dec 2026, relayed by Chief of Staff.
Status note: several open questions are now marked DECIDED (section 16). A pre-public security checklist is in section 19. Draft files for a future public repo are staged locally and have not been pushed.
Scope: research and recommendations only. I wrote no application code, opened no PR, pushed nothing, changed no setting, and sent no message. Nothing here goes public without Abhishek's go.

**Name and repo:** The product is Joyslip. The public GitHub repository is `circuitstudioai/joyslip`. The package and skill slug is `joyslip`. Tools use the prefix `joyslip_*`. The working title was Your Turn. Historical references to the old private repo `circuitstudioai/your-turn` and to the existing Hobby-team site `your-turn-three.vercel.app` are intentional and refer to those existing artifacts only.

How to read this doc: short sentences, no hype. Every web fact has a link. If I could not verify something, it says **unverified**. "Inference" means my reading of the evidence, not a fact.

Inputs I read: the v1 repo (read-only, via GitHub tools), the live site (curl), the Nov 2026 architecture Page, Product's [mvp-scope.md](../product/mvp-scope.md) and [PRD.md](../product/PRD.md) (v0.1 draft), Market Research's [market-research.md](../research/market-research.md) (YT-1 and the YT-1b follow-up in the same file).

---

## 0. Read this first

### 0.1 Headline recommendation

1. **Shape: skill-first, with a small shared core, served through one MCP server in two modes.** Ship a portable `your-turn` skill, a Telegram reference bot, and a hosted no-install path on the same core. The MCP server is the common door: local stdio or HTTP (no OAuth, or a simple token, SQLite) for self-host; remote Streamable HTTP with OAuth 2.1 and Postgres for the hosted multi-tenant path. That hosted door also serves a Claude directory listing and, later, a ChatGPT plugin. Billing stays on our own site. Memory holds only what users explicitly save. I agree with YT-1 and most of YT-1b, with the caveats in section 3.2.
2. **No agent framework.** Product's design already makes the model a word-writer that returns ids from our library (PRD 8.1). That needs only a provider-agnostic call layer: the Vercel AI SDK core (Apache-2.0) with Gemini, OpenRouter, Ollama and a mock provider. Mastra, LangGraph, Google ADK, OpenAI Agents, Pydantic AI and Letta are not needed for the MVP (section 12).
3. **Hosts to target:** OpenClaw, Hermes Agent and nanobot for the OSS skill. Claude (directory connector) and later ChatGPT (plugin) for the hosted MCP. One skill package works on the three OSS hosts, with thin adapters (section 4). Directory listings are a later step and need Abhishek's go (section 7).
4. **Reference bot and hosted version run on:** TypeScript, a host-independent `core` package, one MCP server package with two modes, grammY for Telegram (long polling for self-host, webhook for hosted), Drizzle on Postgres (hosted and Compose) and SQLite (local), Next.js only for the web/PWA shell and, later, billing.
5. **Our defaults:** Gemini paid tier only, model `gemini-3.1-flash-lite` (section 20). Vercel Pro, once Abhishek has set up the paid budget. Supabase Pro as plain Postgres, or another paid Postgres. Free tiers are not used for a company-owned demo with family data (section 9). Paid hosting cap: **US$100/month total** (section 20). No spend until Abhishek does the sign-ups himself.
6. **Hobby-term finding still stands:** Vercel Hobby is "personal or non-commercial" and may use Your Content to train AI models ([Terms](https://vercel.com/legal/terms)). The live `your-turn-three.vercel.app` project is on a Hobby team. Move it only after the paid plan is in place (section 9.1 and 20).
7. **Repo (DECIDED):** a fresh public `circuitstudioai` repo from one clean commit, after the pre-public security checklist in section 19 passes. Archive the old `your-turn` repo. Invite `abhisheksisodia`.
8. **License (DECIDED):** Apache-2.0 for code, DCO sign-off, no `ee/` folder at launch. Hobby content: Apache-2.0, the same as the code and assets. Copyright holder: Circuit Studio AI Inc. `SECURITY.md` contact: contact@circuitstudio.ca.
9. **PR #1 is merged and deployed (DECIDED).** GitHub reports every merged PR as `state: closed`. The `merged` field is `true`. Abhishek confirmed on 5 Dec 2026 that he merged it himself (section 1.1).
10. **Nothing in this doc is a legal opinion.** Kid-data law and platform terms still need a lawyer's read before a hosted launch with real family data.

### 0.2 Short answers to Chief of Staff's items (1) to (5)

| # | Question | Short answer |
| --- | --- | --- |
| 1 | PR #1: closed vs merged vs deployed | **All three are true.** Merged 2026-11-18 6:57 AM ET by the `circuitstudioai` account as a squash commit `1395ec7`, which is `main` HEAD. The production deploy of that commit went live about 2 minutes later. **DECIDED (5 Dec 2026):** Abhishek merged it himself. |
| 2 | Do free hosting tiers allow a company-owned public demo? | **Vercel Hobby: no** (personal or non-commercial only). **Supabase Free:** no non-commercial clause found, but projects pause after 1 week idle and have no backups. **Render Free:** "Do not use them for production". **Fly, Railway:** commercial use not addressed on the pages I read (unverified). **Cloudflare:** terms do not bar commercial use, but the stack must fit Workers or Pages. Section 9.1. |
| 3 | Do free model tiers train on inputs? | **Gemini unpaid: yes** (content is used to improve Google products; humans may read it; "Do not submit sensitive, confidential, or personal information"). **Gemini paid: no.** **OpenRouter:** depends on the provider; some may train, and you can filter them out. **OpenAI API:** not used for training by default. For family data use paid Gemini, a no-train OpenRouter route, or local Ollama. Section 9.2. |
| 4 | MIT vs AGPL-3.0 with an `ee/` folder | **DECIDED:** Apache-2.0 with DCO for code, assets and hobby content. No `ee/` at launch. Section 14. |
| 5 | Reuse the repo or start fresh | **DECIDED:** a fresh public `circuitstudioai` repo from one clean commit, after the section 19 checklist passes. Archive the old repo. Invite `abhisheksisodia`. The old repo has no LICENSE, Toronto/RLS copy, and Maple/Billyard names in older commits and PR refs. My secrets scan found no keys, but it was a pattern scan, not a full gitleaks run. Section 13. |

---

## 1. Current state of `circuitstudioai/your-turn` (v1)

Checked on 2026-12-05 with read-only GitHub tools and curl.

Repo facts: private, default branch `main`, created 2026-11-18 (about 9:36 PM ET on Nov 17), last push 2026-11-18 (6:58 AM ET), no license, no topics, homepage `https://your-turn-three.vercel.app`.

Branches: `main` (`1395ec7`), `cursor/your-turn-weekend-1-01e6` (`bab6e8c`), `docs/your-turn-deployment-handoff-20261118` (`65e434c`).

### 1.1 PR #1: closed, merged and deployed (the discrepancy, resolved)

| Field | Value (GitHub API) |
| --- | --- |
| Title | "feat: Your Turn Weekend 1: PWA scaffold, Supabase auth, household RLS" |
| `state` | `closed` |
| `merged` | **`true`** |
| `merged_at` / `closed_at` | 2026-11-18 11:57:45 UTC = **6:57:45 AM ET** |
| `merged_by` | `circuitstudioai` |
| `merge_commit_sha` | `1395ec7780e791ee6915643c3da64d11ccaabb72` |
| Size | +9,391 / -1, 77 files, 8 commits, head `bab6e8c`, base `1a6709e` |
| Reviews | none |

What is on `main`:

- `main` has **2 commits**: `1a6709e` "Initial commit" and `1395ec7` "(#1)". The second is a **squash merge** signed by GitHub (`web-flow`), authored as "Circuit Studio AI".
- The PR's 8 original commits are **not** on `main` as separate commits. Their content is, squashed into one. That is the likely source of "it looks not merged": a check such as `git branch --merged` on the PR head will say no, because a squash creates a new commit.
- `main` HEAD is `1395ec7`. Two checks passed on it: `quality` and `database`.

Why Product saw "closed": GitHub shows `state: closed` for every merged PR. `merged: true` is the truth. Nothing was closed without merging.

What is live (curl, 2026-12-05):

| URL | Result |
| --- | --- |
| `/` | 200. "Your turn for something small and joyful", "Working title · Weekend 1", banner "Almost ready, connections needed" |
| `/sign-in` | 200 |
| `/home` | 307 redirect to `/sign-in?next=%2Fhome` |
| `/manifest.webmanifest`, `/sw.js`, `/offline` | 200 |
| Headers | `server: Vercel`, `x-vercel-cache: HIT`, `age: 1472927` s |

- The `age` header puts the cached page at about 2026-11-18 11:59 UTC (6:59 AM ET), about 2 minutes after the merge. That fits a production deploy of `1395ec7`.
- A comment on PR #1 from the `circuitstudioai` account (12:00 UTC) says production deployment `dpl_HE85VELNdAavbYNgQ8zt9yxdY1wR` is READY and matches the merge commit. I cannot confirm that from Vercel directly, because the Vercel connector is not signed in. So: **consistent with the evidence, not independently verified.**
- The site shows no Supabase keys are set. Sign-in cannot work. It is live, public, and still a placeholder.
- **Who merged it (DECIDED, 5 Dec 2026):** Abhishek confirmed he merged PR #1 himself. The GitHub actor was the `circuitstudioai` account. The "release review" and "landing and hosting receipt" comments also came from that account. Hold further merges and production deploys until Abhishek gives an explicit go.
- **Privacy note:** the repo is private but the site is public.

### 1.2 What v1 has

Stack: Next.js 15.5, React 19, Tailwind 4, Radix-style UI, Motion, Supabase (`@supabase/ssr`, `supabase-js`), Zod 4, Cloudflare Turnstile, Vitest, Playwright, pgTAP, pnpm, GitHub Actions CI.

| Area | What exists |
| --- | --- |
| Routes | `/` landing, `/sign-in`, `/home` (empty "Sunday card" placeholder), `/offline`, `app/auth`, `middleware.ts` |
| PWA | manifest, service worker, offline page |
| Auth | Supabase email auth, safe-redirect helper, Turnstile check |
| Data | 3 migrations (Weekend 1, security hardening, remove membership oracle). Tables for households, members, kids (age bands), taste profiles, memories (280 cap), plans, picks, reflections, `ai_usage`, an `app_config` kill switch, audit log. PostGIS catalogue and raw-listing tables. Synthetic seed. pgTAP tests |
| AI | `lib/buddy/` is a README and a stub. **No model call exists** |
| Docs | README, `docs/ARCHITECTURE.md`, `docs/SECURITY.md`, `CONTRIBUTING.md`, `.env.example` |
| Missing | LICENSE, AGENTS.md, PRD, any model code, scheduler, Telegram, ICS, export/delete, hobby library, Docker |

Migration filenames are dated `20251118...` (2025). That is a typo-level quirk for 2026-11-18. It does not break anything.

### 1.3 Reusable vs missing

Matches Product's reuse table (mvp-scope.md). My view:

- **Reuse:** copy and tone, design tokens, PWA shell, age-band idea, "ids only" ranker rule, kill-switch idea, Zod env pattern, CI shape.
- **Adapt:** pgTAP-style tests become app-layer tests, because RLS that calls `auth.uid()` ties us to Supabase.
- **Drop or defer:** PostGIS, catalogue, cover requests, Toronto defaults, household invites.
- **Missing and now needed:** the core package, hobby library, Telegram bot, scheduler, MCP server, skill, export/delete, Docker, license.

### 1.4 Open PRs and previews

| Item | State |
| --- | --- |
| PR #2 "docs: deployment setup and Supabase handoff" | Open, **draft**. Adds `docs/DEPLOYMENT.md` (+46). Head `65e434c`. |
| Its preview | `your-turn-git-docs-your-turn-d-959a2f-circuitstudioais-projects.vercel.app` (preview only; I did not touch it) |
| What PR #2 records | Vercel Hobby team, Node 22, `NEXT_PUBLIC_SITE_URL` set, **Supabase project not created** (blocked on login and Free-plan verification), Gemini/Turnstile/`CRON_SECRET` deferred, "never run seed or reset on hosted" |

Preview deploys are fine to leave. I recommend we do not merge PR #2. It documents a Supabase plan we are replacing.

### 1.5 History and secrets scan

I read the diffs of 9 commits (the 8 PR commits plus PR #2's commit) and ran regex checks over them. Patterns: `sk-`, `AIza`, JWT `eyJ`, `ghp_`/`github_pat_`, `xox`, private-key headers, `sb_secret_`, `AKIA`.

- **No keys, tokens or private keys found.**
- Emails found: `contact@circuitstudio.ca` (commit author) and `cursoragent@cursor.com` (co-author trailer). Nothing else.
- **Older commits contain test personas named "Maple Parent / Maple Co-parent / Maple family"** (`*@example.test` emails). A later commit renamed them to "Cedar" and its message says "grep-clean for Maple/Billyard/BIL". The diff of that commit shows "Billyard" text. These sit in the feature branch history and in the PR ref `refs/pull/1/head`, even though `main`'s squash is clean.
- Limits: this is **not** a full gitleaks or trufflehog scan. GitHub's API omits patches for very large files (such as `pnpm-lock.yaml`). Squashed `main` is the only history a public repo would normally show, but making a repo public exposes **all** branches and PR refs.

---
## 2. Alignment with Product and Market Research

### 2.1 Where Product's MVP scope and PRD already match this design

- The model only returns ids from our library and writes words (PRD 8.1, 8.2). I keep this. It is also what makes small models and the skill route safe.
- Anonymous start with a deferred account (US-01). Fits local-first and the skill.
- Telegram first with a one-time pairing code, fixed command help, a 3-message weekly cap, `/stop` (US-16 to US-18).
- An idempotent scheduler tick with catch-up and quiet hours (US-19).
- `MODEL_PROVIDER=gemini|openrouter|ollama`, template fallback, daily cap, kill switch, `model_usage` with no text (US-20, US-21).
- Export and delete, age bands only, no names, no location (US-22, US-23, PRD 11.2).
- Drop Supabase Auth and `auth.uid()` RLS (A9). I agree.

### 2.2 Conflicts and changes (please resolve)

| # | Product says | I recommend | Why |
| --- | --- | --- | --- |
| C1 | "Single Next.js app" is the centre (A9, PRD 10.1) | Centre is a `core` package. Next.js is only the web/PWA shell. | The skill, MCP server and bot must run without Next.js. |
| C2 | Postgres only, one schema for self-host and hosted | Postgres for the app (as Product says). **SQLite adapter for the skill and single-family mode.** One shared store interface and one contract test suite. | A skill user will not run Docker and Postgres. Needs a spike to confirm (open question Q10). |
| C3 | Mobile PWA is a MUST (mvp-scope) | Keep a thin web app for the hosted path and the no-key demo. Demote the full PWA from "must for the skill and reference bot". | Skill-first reaches tinkerers; the hosted web reaches parents. Product and Abhishek should confirm the scope. |
| C4 | Hosted demo on free tiers, $0 spend cap (A4, M-demo) | Demo mode with no accounts and no personal data. Host on a service whose terms allow it. Not Vercel Hobby. Real family data goes on a paid tier. | Section 9. |
| C5 | MIT for code and content (A3) | **DECIDED:** Apache-2.0 for code, assets and hobby content. Update the PRD assumption. | Section 14. |
| C6 | Scheduler tick every minute, optional `/api/jobs/tick` (US-19) | Keep the contract. Note Vercel Hobby cron runs once a day. | [Vercel cron docs](https://vercel.com/docs/cron-jobs/usage-and-pricing): Hobby is daily with up to ±59 min precision; per-minute needs Pro. |
| C7 | PR-11: demo banner says free-tier model terms "may allow" training | Rephrase: "The free Gemini tier **does** use inputs to improve Google products. We use the paid tier, or none." | Section 9.2. |
| C8 | Email as a fallback channel (mvp-scope) | Fine, but SMTP is friction for the 10-minute quickstart. Make it optional and off by default. | Self-host simplicity. |
| C9 | OSS-1: copyright holder "Circuit Studio AI Inc." | **DECIDED:** Circuit Studio AI Inc. `SECURITY.md` contact: contact@circuitstudio.ca. | Section 16. |
| C10 | A6 requires an IP check | Dropped: Abhishek confirmed his OpenTable agreement allows external projects. Nothing is public until he gives the go. | Chief of Staff update. |
| C11 | PRD layout uses `lib/*` inside one app | Monorepo: `packages/core`, `apps/web`, `apps/bot`, `skill/`, `mcp/`. | Section 13.3. |
| C12 | Phases A to F build a web app first | Add a phase G (skill and MCP). Order: core, bot, skill, hosted OAuth MCP, then directory listings. | Section 3.4. |
| C13 | Payments are out of scope for the MVP (mvp-scope) | Keep them out of v0.1. Billing on our own site is a later layer, used when we list in ChatGPT or sell a hosted plan. | YT-1b and section 7.4. |
| C14 | YT-1b says a ChatGPT app "must offer a local-supply tool ChatGPT cannot do alone, such as Toronto recreation and library listings" | Do **not** bring the Toronto catalogue back only to satisfy a directory rule. Product already dropped Toronto defaults. The distinctive work is the Sunday Card, shrink, and our hobby library. Whether OpenAI accepts that as "not natively supported" is **unverified** until we try, with Abhishek's go. | YT-1b section 6 vs mvp-scope. |
| C15 | Hosted demo on free tiers, \$0 cap (A4) vs a paid budget | **DECIDED:** paid hosting cap is US\$100/month total, covering hosting, a paid Gemini key and Postgres. No spend until Abhishek does the sign-ups. Telegram first, WhatsApp later. | Section 20. |

PRD sections I reviewed for Product (8, 10, 12): section 8 is sound. Section 10 changes as C1, C2, C11. Section 12 (security) is good; I add the supply-chain rules (section 8) and a Telegram webhook note for hosted (section 6).

---

## 3. Recommended shape: skill-first with a shared core

### 3.1 The picture

```
            +--------------------------------------------------+
            |  core  (TypeScript, no host or framework)          |
            |  library, card selection, shrink, check-in,        |
            |  explicit-save notes, nudge rules, export/delete   |
            |  interfaces: Store, Clock, Scheduler, Notifier,    |
            |              ModelProvider                          |
            +----------------------+-----------------------------+
                                   |
                    one MCP server package, two modes
                                   |
         +-------------------------+--------------------------+
         |                                                    |
  Mode A: self-host                                  Mode B: hosted
  stdio, or local HTTP                               Streamable HTTP
  no OAuth, or a simple token                        OAuth 2.1, PRM, CIMD
  SQLite, single tenant                              Postgres, multi-tenant
         |                                                    |
  SKILL.md + OpenClaw /                          Claude directory,
  Hermes / nanobot                               later ChatGPT plugin,
  Telegram bot (in-process                       Telegram webhook
  or local MCP)                                  (first-party client),
                                                 optional remote skill
                                                 clients, web/PWA,
                                                 billing on our site later
```

### 3.2 Where I agree and disagree with Market Research (YT-1 and YT-1b)

YT-1 verdict: "Pivot: go open-source, but as a skill pack plus a small reference buddy", 64% confidence. YT-1b (same file, follow-up) keeps that pivot and adds a hybrid framing, 66% confidence: one remote MCP server with OAuth, a Claude directory listing, a later ChatGPT app, billing on our own site, and memory that holds only what users explicitly save.

**Agree**

- A skill rides on channels, a scheduler and memory the host already has. That is less to build and less to secure. All three hosts have cron and MCP (section 4.2).
- Trust is the wedge: outbound-only Telegram polling, no open ports, age bands only, no shell tools.
- WhatsApp is not a launch channel (verified in section 5.2).
- A hosted no-install path is needed for non-technical parents.

**Disagree or add caution**

1. **A skill is instructions, not guarantees.** The shrink rule, the weekly cap and deletion must be code, not prose. So the skill must call an MCP server (the `core`). "Skill only" is not enough. "Skill plus MCP server" is.
2. **Skill users are a narrow audience.** They are people who already run an agent. Most parents will come through the hosted path. So the hosted path is not an afterthought. It decides the product's reach.
3. **Plugin APIs are riskier than skills.** OpenClaw's plugin SDK is marked experimental in its docs (see [config and extensions](https://docs.openclaw.ai/gateway/config-extensions)). `SKILL.md` follows a [public spec](https://agentskills.io/specification). Use only `SKILL.md` plus MCP. Write no host plugins.
4. **"Local-first plain files" vs a database.** I agree with plain-text export (Markdown and JSON). I would not make plain files the store. Idempotent jobs, a weekly cap and queries are safer in SQLite. Export gives users the same transparency.
5. **Numbers.** Market Research cites "824 to 1,184" malicious skills. I verified 341 and 824 (section 8.1). I could **not** verify 1,184. Treat it as unverified.

**Agree with YT-1b**

- One MCP server can serve the OSS skill (when pointed at a server), the Telegram bot, a Claude directory connector, and later a ChatGPT plugin. That matches the MCP authorization model and both directories' "remote HTTPS MCP" path (section 7).
- Keep the open core runnable without the hosted OAuth path. The MCP spec itself says authorization is optional, and stdio transports should take credentials from the environment, not from OAuth ([MCP authorization](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization)).
- Ship the skill and Telegram bot first. Build the remote OAuth mode before any directory submission. Any listing needs Abhishek's go.
- Claude first: its submission rules are public and detailed, and the directory is not a store ([submission](https://claude.com/docs/connectors/building/submission), [policy](https://support.claude.com/en/articles/13145358-anthropic-software-directory-policy)).
- Billing on our own site, never inside ChatGPT. OpenAI's plugin guidelines ban selling digital goods and subscriptions in the plugin, and allow a user to sign in to an existing paid account without promoting upgrades ([plugin guidelines](https://developers.openai.com/plugins/plugin-guidelines) section 5.1). Claude publishes no checkout or payout program in the directory policy I read.
- Explicit-save-only memory. Claude's policy 1.G forbids querying Claude's memory or chat history, and forbids persistently storing conversation content to build profiles or change Claude's behaviour across sessions. Policy 1.E forbids collecting extraneous conversation data, even for logging. OpenAI's guidelines say not to request or reconstruct full conversation histories ([6.4](https://developers.openai.com/plugins/plugin-guidelines)). That is also the right privacy design for a family product.
- Gemini Connected Apps later, while that platform is in preview. I did not re-verify Gemini apps for this revision; YT-1b already covers them.

**Disagree or add caution (YT-1b)**

1. **The core is not the MCP server.** The core is still domain logic. The MCP server is a door. Designing "the core as one remote MCP server" would make OAuth and multi-tenancy mandatory for self-hosters. That fights the 10-minute Compose path. Two modes, one package (section 7.1).
2. **Do not restore a Toronto catalogue** only so a ChatGPT plugin can claim a "local-supply tool" (C14). I have not verified whether the Sunday Card method alone meets OpenAI's "not natively supported" rule ([guidelines 1.1.a](https://developers.openai.com/plugins/plugin-guidelines)).
3. **Payments stay out of v0.1.** Product already parked them. An account on our site that a ChatGPT user can sign into can come later. Do not build Stripe into the first hosted MCP.
4. **Dynamic Client Registration is deprecated** in MCP protocol version `2026-07-28`. New work should prefer Client ID Metadata Documents, and keep DCR only as a fallback ([spec](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization)). Claude still supports DCR by default, but tells high-traffic directory servers to prefer CIMD or Anthropic-held credentials, because DCR can register a new client on every fresh connection ([Claude auth](https://claude.com/docs/connectors/building/authentication)).
5. **The Telegram bot is a first-party client.** On self-host it talks to the core in-process, or to local stdio/HTTP MCP, with no user OAuth. On hosted it uses a service credential we issue, not a browser OAuth dance on every message.
6. **Directory listings are not launch-blocking.** They need a privacy policy URL, a test account, tool annotations, a paid Claude plan to submit, and OpenAI org verification for ChatGPT. Treat them as a later phase.

### 3.3 What each piece is

| Piece | What it is | Runs where |
| --- | --- | --- |
| `core` | Pure TypeScript domain logic. No HTTP, no Telegram, no Next.js. | Anywhere Node runs |
| Stores | `store-sqlite` (local) and `store-postgres` (app, hosted). One contract test suite. | Local file or Compose or hosted |
| `llm` | Provider interface: `gemini`, `openrouter`, `ollama`, `mock`. Wording and optional re-rank only. | Same |
| `mcp` | One MCP server package, two modes (section 7.1). Same tools (4.3). | Local: stdio or HTTP. Hosted: Streamable HTTP with OAuth. |
| `skill` | `skills/your-turn/SKILL.md`, a self-contained instruction file. | Inside the host |
| `apps/bot` | Telegram reference bot. | Self-host container or hosted |
| `apps/web` | Next.js PWA, first-run flow, demo mode, hosted shell. | Self-host or hosted |

### 3.4 Build order

1. `core` plus the hobby library (the Sunday Card works from the command line with no AI).
2. SQLite and Postgres stores with a shared contract test.
3. Telegram reference bot (self-host).
4. MCP server in **Mode A** (stdio / local HTTP) and the skill.
5. Web/PWA shell and a simple hosted path (demo, Telegram webhook).
6. MCP server **Mode B** (OAuth, Postgres, multi-tenant), once we are ready to list.
7. Claude directory submission, then a ChatGPT plugin, each with Abhishek's go. Billing on our site sits here, not earlier.
8. Demo hardening and the opt-in ping can run in parallel with 5.

Why this order: steps 1 to 4 are cheap, testable, and need no hosting spend. Step 5 is where money and terms start. Steps 6 and 7 need a privacy policy, an authorization server, and legal review (Q13). Paid accounts are set up only by Abhishek, under the US$100/month cap (section 20).

---

## 4. (a) The portable skill format

### 4.1 What each host actually uses (verified in docs)

| | OpenClaw | Hermes Agent | nanobot |
| --- | --- | --- | --- |
| Skill format | `SKILL.md` folder with YAML frontmatter. [Docs](https://docs.openclaw.ai/tools/skills) say it follows the AgentSkills spec. | `SKILL.md`, [compatible with agentskills.io](https://hermes-agent.nousresearch.com/docs/user-guide/features/skills), with optional Hermes extras (`hermes:` block, `platforms`, `requires_toolsets`, `config`). | AgentSkills-style `SKILL.md` ([skill-creator](https://github.com/HKUDS/nanobot/blob/main/nanobot/skills/skill-creator/SKILL.md)); `name` and `description`; optional `metadata` JSON with a `nanobot` key. |
| Required fields | `name`, `description` | `name`, `description` | `name`, `description` |
| Host-specific gating | `metadata.openclaw.requires` (bins, env, config). The old `metadata.clawdbot` is no longer read. | `hermes:` block | `metadata.nanobot` |
| Install | `openclaw skills install @owner/slug`, or `git:owner/repo@ref`, or a local folder | `hermes skills install` from skills.sh, ClawHub, GitHub or a URL. Third-party installs get a quarantine scan and a `lock.json` hash. | skills.sh, SkillHub or ClawHub through `npx`; WebUI; marketplace skills "may include scripts. Review them before installing." |
| MCP | Yes: `mcp.servers`, stdio or HTTP/SSE ([docs](https://docs.openclaw.ai/tools/mcp)) | Yes: `mcp_servers` in `config.yaml` ([docs](https://hermes-agent.nousresearch.com/docs/user-guide/features/mcp)) | Yes: stdio, HTTP, SSE, with `enabledTools` ([guide](https://github.com/HKUDS/nanobot/blob/main/docs/guides/mcp-tools-for-ai-agents.md)) |
| Scheduler | `openclaw automations` (alias `cron`): `--at`, `--every`, `--cron` ([docs](https://docs.openclaw.ai/automation/cron-jobs/)) | `hermes cron create`; gateway scheduler ticks every 60 s ([docs](https://hermes-agent.nousresearch.com/docs/user-guide/features/cron)) | `cron` tool with `every_seconds`, `cron_expr` (with `tz`), `at` ([cron skill](https://github.com/hkuds/nanobot/blob/main/nanobot/skills/cron/SKILL.md)); heartbeat every 30 min by default |
| Memory | Markdown files (`USER.md`, `MEMORY.md`, daily notes) | `MEMORY.md` and `USER.md` | Workspace files |

The generic spec: a directory with `SKILL.md`; `name` (max 64 characters, lowercase and hyphens, must match the folder name); `description` (max 1024); optional `license`, `compatibility`, `metadata`, and an experimental `allowed-tools`; optional `scripts/`, `references/`, `assets/` ([agentskills.io](https://agentskills.io/specification)).

### 4.2 Verdict: one package, thin adapters

**One `SKILL.md` package can target all three** for the instructions layer. All three require only `name` and `description`, and all three accept extra metadata. What differs is small and lives outside the skill text:

| Difference | Adapter we ship (docs only, no code) |
| --- | --- |
| MCP config syntax (`mcp.servers` JSON, `mcp_servers` YAML, nanobot's tools config) | Three copy-paste snippets in `skill/adapters/<host>.md` |
| Install command and folder | One "Install on X" section per host, pinned to a tag |
| Host-specific metadata (`metadata.openclaw`, `hermes:`, `metadata.nanobot`) | Optional, namespaced. Core `SKILL.md` works without them. |
| Scheduler syntax | The skill says "create one weekly job with the host's scheduler that calls tool `joyslip_due`". Per-host examples in the adapter docs. |
| Memory | Our core keeps its own store. It never writes into the host's `MEMORY.md`. Export is a tool. |

Rules for portability:

- `SKILL.md` must stand alone. Hermes can install from a bare `SKILL.md` URL, so it cannot depend on other files to work.
- Do not lean on `allowed-tools`. It is marked experimental and I did not verify how each host enforces it.
- I did **not** test how strictly each host parses unknown frontmatter. Before release, install the skill on all three and record the result in `docs/hosts.md`. Until then: **unverified**.
- No host plugins. Plugin APIs change faster than `SKILL.md`.

### 4.3 The MCP tool surface (small on purpose)

Claude and OpenAI both require a `title` plus `readOnlyHint` or `destructiveHint` on every tool, and they reject a single tool that mixes safe and unsafe operations ([Claude review criteria](https://claude.com/docs/connectors/building/review-criteria), [OpenAI plugin guidelines](https://developers.openai.com/plugins/plugin-guidelines)). Tool names must be 64 characters or fewer (Claude policy 5.C). So `joyslip_get_card` must not also deal a card.

| Tool | Does | Hint | Default scope | Exposed where |
| --- | --- | --- | --- | --- |
| `joyslip_get_card` | Returns this week's card, or empty | `readOnlyHint: true` | `joyslip:card:read` | All clients |
| `joyslip_deal_card` | Deals this week's card if none exists | `destructiveHint: false` (additive write) | `joyslip:card:write` | All clients |
| `joyslip_swap` | Swaps once, within the weekly limit | `destructiveHint: false` | `joyslip:card:write` | All clients |
| `joyslip_not_this_week` | Marks a rest week | `destructiveHint: false` | `joyslip:card:write` | All clients |
| `joyslip_checkin` | Records loved / fine / none, runs shrink | `destructiveHint: false` | `joyslip:checkin:write` | All clients |
| `joyslip_note` | Saves a memory note the user asked to save (280 cap) | `destructiveHint: false` | `joyslip:note:write` | All clients |
| `joyslip_export` | Export JSON of saved and operational data | `readOnlyHint: true` | `joyslip:export` | All clients |
| `joyslip_delete` | Delete the profile and all stored data | `destructiveHint: true` | `joyslip:delete` (not in the default grant; step-up) | All clients, with confirmation |
| `joyslip_due` | Returns what to send now, idempotent (`tick`) | `destructiveHint: false` | `joyslip:due` | First-party and self-host only. Not in the Claude or ChatGPT directory tool set. Our hosted scheduler calls this. |

No shell, no file access outside the data folder, no network except what the user configures (a model provider, if any). This is the "minimal capability" promise in section 8.

---

## 5. (b) The shared core: domain logic, state store, scheduling contract

### 5.1 Domain logic (from PRD 8.2, kept as written)

- Hard filters, scoring and a stable hash tie-break are pure functions. Same input, same card. Testable with fixtures.
- Shrink state machine: full, then ten-minute, then rest. No streak, no score.
- Memory notes: 280 characters, user-visible, deletable, treated as personal.
- Nudge rules: quiet hours (21:00 to 08:00), at most 3 outbound messages per profile per card week.
- Optional model steps (re-rank among the 5 shortlisted ids, wording). Any invalid output falls back to the template. The core never gives the model a tool.

### 5.2 State store

| Option | Good | Bad | Use for |
| --- | --- | --- | --- |
| SQLite file | Zero setup, one file, easy backup, easy delete | One writer | Skill/MCP, single-family bot |
| Postgres | Multi-user, backups, matches PRD | Needs a server | Compose app, hosted |
| Both behind one `Store` interface | Same domain tests on both | Two adapters to keep in step | **Recommended** |

- Drizzle ORM (Apache-2.0) supports both Postgres and SQLite. The two schemas still need to be kept in step by a contract test. I did not prototype it. A spike should confirm the cost (Q10). An alternative to evaluate is an embedded Postgres in WASM so there is one schema. **Unverified.**
- Authorization is app-level. Every query is scoped by `profile_id` (PRD PR-1). No RLS tied to Supabase.

### 5.3 Scheduling contract

The contract is one idempotent function: `tick(now)`.

- It finds due items (card dealt, slot reminder, check-in, one follow-up) and writes them to an `outbox` keyed by (profile, week, kind). Running it twice sends once.
- Missed ticks catch up once after downtime (US-19).
- Quiet hours and the weekly cap are checked in `tick`, not in the caller.
- **Who calls `tick`:**

| Surface | Caller |
| --- | --- |
| Skill/MCP | The host's own scheduler calls `joyslip_due` (all three hosts have cron) |
| Self-host bot | An in-process timer, once a minute, plus `GET /api/jobs/tick` with `CRON_SECRET` |
| Hosted | Vercel Cron (per-minute needs Pro), or an external trigger such as a Cloudflare Worker cron (the free Workers plan allows 5 cron triggers per account, [limits](https://developers.cloudflare.com/workers/platform/limits/)). Minimum interval **unverified**. |

- Single runner: a Postgres advisory lock (PRD 12.4), or a lock row in SQLite.
- For a weekly card at a user's local time, an hourly tick is enough. A daily tick (Vercel Hobby) is not.

---

## 6. (c) The Telegram reference bot

- **Library:** [grammY](https://grammy.dev/) (MIT).
- **Modes:** long polling by default (no public URL, no open port); webhook for hosted. Telegram does not allow `getUpdates` while a webhook is set ([bot FAQ](https://core.telegram.org/bots/faq)). A serverless host cannot keep a long poll open, so hosted uses the webhook. This answers Product's question about the advisory lock: the lock matters for self-host polling, not for the hosted webhook.
- **Limits** (same FAQ): about 1 message per second per chat, about 30 per second for broadcasts. Our cap of 3 messages per week is far under both.
- **Pairing (PRD US-16):** the web app or the CLI shows a one-time 8-character code, valid 15 minutes, single use. The user opens `https://t.me/<bot>?start=<code>`. The bot stores only the numeric chat id. Pairing friction is one tap and one "Start". Whether bots can message a user first without a Start is **unverified**. The design does not need it.
- **Behaviour:** inline buttons "I'm in / Swap / Not this week". Free text gets fixed command help with no model call. `/stop` unlinks. A blocked bot marks the channel disabled.
- **Webhook safety:** check the secret-token header (PRD 12.4).
- **Self-host:** one container, one SQLite volume, one bot token in `TELEGRAM_BOT_TOKEN`. Never in git.
- **It uses the same `core` and MCP tools.** If the bot works, the skill is a thin layer over the same logic.

### Channels beyond Telegram (constraints, verified)

| Channel | Constraint | Verdict |
| --- | --- | --- |
| WhatsApp Cloud API | Meta's [Business Platform terms](https://www.facebook.com/legal/Meta-Terms-for-WhatsApp-Business-Platform) bar "AI Providers" whose primary function is a general-purpose assistant, from 2026-01-15, with exceptions for legally required markets (EEA, Italy, Brazil, Türkiye; see [Meta's AI-provider page](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/ai-providers/)). Messages outside the 24-hour window need approved templates ([pricing](https://developers.facebook.com/docs/whatsapp/pricing)). Canada is not on the exception list. Whether a hobby buddy counts as "general-purpose" is Meta's call: **unverifiable**. | Not at launch. Later, as a plain scheduled-reminder bot, after asking Meta. |
| WhatsApp via unofficial libraries (Baileys) | The library's README disclaims affiliation and warns about ToS risk. | No. |
| iMessage | Apple Messages for Business needs an approved provider and live-agent escalation, with no direct bot connection ([Apple FAQ](https://register.apple.com/resources/messages/messaging-documentation/faq)). Consumer iMessage works only through an unofficial bridge on a signed-in Mac (OpenClaw's `imsg`). | Not in our code. Skill users on OpenClaw may get it from the host. |
| Web push | iOS needs the app installed to the Home Screen, iOS 16.4+ ([WebKit](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/)). | Fallback only. |
| Email | SMTP setup and CASL consent. | Optional, off by default. |

---

## 7. (d) The hosted no-install path

**Goal:** a parent taps a link, gets a card, pairs Telegram, and installs nothing.

What it needs: web app (first run, demo mode), Telegram webhook, Postgres, a tick trigger, a model key (optional).

| Part | Default I recommend | Why | Behind an adapter |
| --- | --- | --- | --- |
| Web host | Vercel **on a paid plan**, only with Abhishek's go | Next.js fits, previews are free to use | Yes. Dockerfile is the exit. |
| Database | Plain Postgres. Supabase is fine as a **paid** Postgres, or any Postgres | We do not want Supabase Auth or RLS | Yes. Drizzle + `DATABASE_URL`. |
| Model | Gemini, **paid tier only** | Cheap, good enough for wording | Yes. `MODEL_PROVIDER`. |
| Tick | Vercel Cron (Pro) or a Cloudflare cron | Hobby cron is daily only | Yes. `GET /api/jobs/tick` with `CRON_SECRET`. |
| Telegram | Webhook | Serverless | Yes |
| Auth | Random session id, hash stored (PRD 12.1). No auth library in the MVP. | Less to attack | Add Better Auth later |

**Free-demo option that is allowed by terms:** a **no-data demo mode** (canned cards, no accounts, no notes saved). It collects nothing, so the family-data concerns fall away. It can run where the terms allow commercial use (section 9.1).

**Anonymous first, account later (Product Q7):** the anonymous session is a random id (cookie). Telegram pairing is itself a cross-device identity. If a real account is added later, [Better Auth's anonymous plugin](https://better-auth.com/docs/plugins/anonymous) has an `onLinkAccount` hook for moving anonymous data. Better Auth is MIT, joined Vercel in July 2026, and maintains Auth.js ([post](https://better-auth.com/blog/better-auth-joins-vercel), [Auth.js](https://better-auth.com/blog/authjs-joins-better-auth)). Not needed for v0.1.


### 7.1 Two modes, one MCP package

The same server package runs in two modes. The domain logic does not change.

| | Mode A: self-host | Mode B: hosted |
| --- | --- | --- |
| Transport | stdio (default), or local HTTP | Remote Streamable HTTP over HTTPS |
| Auth | None, or a simple shared token from the environment (`MCP_TOKEN`). The [MCP spec](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization) says authorization is optional, and stdio transports SHOULD NOT follow the OAuth flow: they take credentials from the environment. | OAuth 2.1. The MCP server is a resource server. An authorization server issues tokens. Clients (Claude, ChatGPT, a remote skill host) are OAuth clients. |
| Store | SQLite, one family or a few profiles | Postgres, multi-tenant |
| Who calls it | OpenClaw, Hermes, nanobot, and the Telegram bot on the same machine | Claude directory users, later ChatGPT plugin users, the hosted Telegram webhook (first-party), the web app, optional remote skill clients |
| Scheduler | Host cron calls `joyslip_due`, or the local timer | Our `tick` (`GET /api/jobs/tick` with `CRON_SECRET`). Directory clients do not call `joyslip_due`. |
| Spend | The operator's machine | Under the US$100/month cap (section 20) |

Mode A is the OSS default and ships first. Mode B is added before any directory listing.

### 7.2 Current MCP authorization spec (verified 5 Dec 2026)

Source: [MCP Authorization, protocol version 2026-07-28](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization), plus [authorization server discovery](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/authorization-server-discovery).

- Authorization is **optional**. HTTP implementations that support it SHOULD follow this spec. STDIO SHOULD NOT, and should use environment credentials instead.
- The MCP server is an **OAuth 2.1 resource server**. The MCP client is an OAuth 2.1 client. The authorization server may be co-located or separate. Authorization servers MUST implement OAuth 2.1, with measures for both confidential and public clients.
- MCP servers **MUST** implement [OAuth 2.0 Protected Resource Metadata (RFC 9728)](https://www.rfc-editor.org/rfc/rfc9728). Serve it at a well-known URI and/or advertise it on `401` in `WWW-Authenticate` as `resource_metadata="..."`. The document MUST include `authorization_servers` with at least one issuer, and a `resource` field that is the canonical HTTPS identifier of the MCP server. Clients MUST use this document to discover the authorization server.
- Authorization servers MUST advertise themselves through OAuth 2.0 Authorization Server Metadata (RFC 8414) and/or OpenID Connect Discovery 1.0. Clients MUST support both.
- **Client registration.** Clients MUST obtain a client ID through one of: pre-registration, **Client ID Metadata Documents (CIMD)** (SHOULD), or Dynamic Client Registration (RFC 7591). **DCR is deprecated** as of protocol version `2026-07-28` and is kept for backward compatibility. New implementations should prefer CIMD. A CIMD is an HTTPS URL used as the `client_id`, pointing at a JSON document that includes `client_id` (exactly the document URL), `client_name` and `redirect_uris`.
- Clients MUST implement Resource Indicators for OAuth 2.0 ([RFC 8707](https://www.rfc-editor.org/rfc/rfc8707)). The `resource` parameter is echoed through the flow. MCP servers MUST check that access tokens were issued for them as the audience.
- PKCE is part of the flow. Servers SHOULD put a `scope` parameter on `401` `WWW-Authenticate` challenges. Insufficient scope should return `error="insufficient_scope"` and the scopes still needed, so the client can step up.
- I did not implement or test a server. The above is from the published spec.

**What we should build in Mode B:** Protected Resource Metadata, an OAuth 2.1 authorization server (or a hosted one) that supports CIMD and, as a fallback, DCR, token audience binding, PKCE, and the scopes in section 7.5. Prefer CIMD for Claude and ChatGPT. Claude can also hold a pre-registered client (`oauth_anthropic_creds`). Which authorization server we use is still an open question (Q18).

### 7.3 Claude directory submission (verified)

Sources: [Submit a connector](https://claude.com/docs/connectors/building/submission), [Authentication for connectors](https://claude.com/docs/connectors/building/authentication), [Review criteria](https://claude.com/docs/connectors/building/review-criteria), [Software Directory Policy](https://support.claude.com/en/articles/13145358-anthropic-software-directory-policy) (27 Oct 2026).

Requirements that affect us:

- A remote server, reachable over HTTPS. The portal asks for an `https://` URL. Local servers cannot be submitted on their own; the directory no longer accepts MCP Bundles (MCPB). Skills are not a standalone submission type; bundle them in a plugin if we want that path.
- Streamable HTTP (policy 5.F). SSE may still work for a while and is slated to be deprecated.
- OAuth 2.0 when tools act on a user's account (policy 5.D: "secure OAuth 2.0 with certificates from recognized authorities"). Claude supports `oauth_cimd`, `oauth_dcr`, `oauth_anthropic_creds`, and, for custom connectors, `static_headers`. For a high-traffic directory listing, prefer CIMD or Anthropic-held credentials. DCR can register a new client on every fresh connection. Return `401` with `resource_metadata`; Claude ignores `WWW-Authenticate` on a `200`. Claude uses only the first entry in `authorization_servers`. `client_credentials` is not supported. Redirect URIs include `https://claude.ai/api/mcp/auth_callback` and a port-agnostic localhost loopback for Claude Code.
- Every tool has a `title` and `readOnlyHint` or `destructiveHint`. Split read and write tools. Names 64 characters or fewer. Narrow, accurate descriptions. No prompt-injection patterns in tool text.
- A documentation URL, a privacy policy URL, a support contact, an icon. A standard testing account with sample data, and at least three working prompt examples. Anyone on a **paid Claude plan** can submit, at `claude.ai/directory/manage`.
- Policy 1.E: collect only data needed for the function; no extraneous conversation data, even for logging. Policy 1.G: do not query Claude's memory, chat history, conversation summaries, or user files, and do not persistently store or use conversation content to build profiles or change Claude's behaviour across sessions. That is the basis for explicit-save-only memory (7.6).
- Automatic policy scan; default listing is "Community". Some listings are escalated to Verified review. No payment or payout program in the policy I read. Any submission needs Abhishek's go.

### 7.4 ChatGPT plugin / Apps SDK requirements, including billing (verified)

OpenAI now lists these as **plugins** that can include an MCP server, skills, or both. I used the official plugin pages, not a mirror.

- **Submission:** a stable, public HTTPS MCP endpoint (Streamable HTTP). Upload a plugin ZIP, connect and scan the server, then submit for review ([submission](https://developers.openai.com/plugins/deploy/submission)). Organization verification is required to publish. Need listing metadata, privacy policy, terms, support, a test account, and test cases. Trial or demo plugins are not accepted ([guidelines 1.2.b](https://developers.openai.com/plugins/plugin-guidelines)). The plugin must offer functionality not natively supported by ChatGPT (1.1.a). Whether our Sunday Card method is enough is **unverified**. Do not restore a Toronto catalogue just to argue that point (C14).
- **Auth:** custom OAuth 2.1 that conforms to the MCP authorization spec: Protected Resource Metadata, authorization-server discovery, PKCE, echoing the `resource` parameter, CIMD or DCR or a predefined client ([Authentication](https://developers.openai.com/plugins/build/auth)). API-key and bearer-token flows are not the directory path.
- **Commerce and in-app billing (guidelines section 5.1, read on the official page):** "Currently, plugins may conduct commerce only for physical goods. Selling digital products or services—including subscriptions, digital content, tokens, or credits—is not allowed, whether offered directly or indirectly (for example, through freemium upsells)." Users may sign in to an **existing** paid account and use features already included. Plugins must not display subscription plans, initiate new subscriptions, or promote upgrades. They may explain that a feature needs a different plan and may link to an informational page, but must not link to checkout or a page that starts an upgrade. Listings must not advertise pricing, subscriptions, free trials, discounts or promotions (1.3). Plugins must not serve ads (5.4).
- **Checkout:** external checkout on the developer's own domain is the recommended and generally available path. Current approval is limited to physical goods. In-app checkout with the ChatGPT payment sheet is a private beta for select marketplace partners ([monetization](https://developers.openai.com/plugins/build/monetization)).
- **What this means for us:** sell any hosted plan on our own site, later. The ChatGPT plugin only signs the user in and unlocks what that account already includes. No upgrade UI, no checkout link, no pricing in the listing. Payments stay out of v0.1.

### 7.5 Tenant isolation and token scopes

**Tenant isolation (Mode B):**

- Every row carries a `tenant_id` (an account) and a `profile_id`. The access token's subject maps to one tenant. Every query is scoped to that tenant. A test must prove a tenant cannot read another tenant's rows (extend PRD PR-1).
- App-level scoping is the primary control. Postgres row-level security on `tenant_id` is a useful second layer, and it is not the old Supabase `auth.uid()` design.
- Validate the token: issuer, expiry, signature, and **audience** equal to this MCP resource (RFC 8707). Reject tokens issued for another resource.
- Rate limits per tenant. No shared static credential for directory users.
- `joyslip_due` and the Telegram webhook use a first-party service credential, not a user's Claude or ChatGPT token.
- Later, optional per-tenant encryption keys. Not in v0.1.

**Scopes:**

| Scope | Tools | Default grant? |
| --- | --- | --- |
| `joyslip:card:read` | `joyslip_get_card` | Yes |
| `joyslip:card:write` | deal, swap, not this week | Yes, for a signed-in user |
| `joyslip:checkin:write` | `joyslip_checkin` | Yes |
| `joyslip:note:write` | `joyslip_note` | Yes |
| `joyslip:export` | `joyslip_export` | Yes |
| `joyslip:delete` | `joyslip_delete` | No. Requested through step-up when the user asks to delete |
| `joyslip:due` | `joyslip_due` | First-party only |

Advertise `scopes_supported` in Protected Resource Metadata. Put the needed `scope` on `401` and `insufficient_scope` challenges. Do not request `joyslip:delete` or `joyslip:due` in the initial Claude or ChatGPT handshake.

### 7.6 Explicit-save-only memory: shrink, weekly cap, export, delete

**The rule:** we persist only what the user explicitly chose to save, plus the operational records our product must keep to do its job. We never ingest a chat transcript, a host memory file, or a model-written summary as a "memory."

| Kind of data | Stored? | Why |
| --- | --- | --- |
| A note the user submitted through `joyslip_note` or a "save this" button | Yes, 280-character cap | Explicit save |
| Check-in answer (loved / fine / none) and an optional note the user typed into that form | Yes | An explicit button or form, not mined chat |
| Cards we dealt, swaps, rest weeks, shrink variant (`full` / `ten_min` / rest) | Yes | Operational state the user created by using the product |
| Outbox send counts and timestamps | Yes | Operational, for the weekly cap and idempotent `tick` |
| Profile settings the user set (timezone, age bands, budget, quiet hours) | Yes | Explicit settings |
| Chat logs, Claude memory, ChatGPT history, inferred "learned" preferences, auto-saved wording | **No** | Policies 1.E and 1.G, OpenAI 6.4, and our privacy default |

**Shrink** still works. It is a state machine over the last explicit check-in for this week's card, not over a conversation. "Loved" / "fine" / "none" are structured answers. If the user only talks in Claude or ChatGPT and never calls `joyslip_checkin`, shrink does not run. The skill and the tool description must say so plainly.

**The weekly cap** still works. It counts outbound messages we placed in the outbox, not messages the host model sent on its own. Host-composed chat does not count toward the cap, and we do not try to police it.

**Export** includes saved notes, profile settings, cards, check-ins, channel links and operational events. It does not include conversation logs, because we do not have them. The export schema should say that.

**Delete** removes the tenant or profile and all of the rows above, including notes, cards, check-ins, channel links and events. After delete, shrink and the cap have nothing to run on.

**Prompts** still never include unsaved chat, names, emails, Telegram ids or exact location (PRD 8.3). Memory notes go to the model only if the user has opted into that, and they are wrapped as data.

This is my reading of Claude policy 1.G and 1.E and of OpenAI guideline 6.4, applied to our product. It is not legal advice.


---

## 8. (e) Skill supply-chain safety

### 8.1 What happened, verified

- Source: Palo Alto Networks' [ClawHavoc write-up](https://www.paloaltonetworks.com/blog/security-operations/clawhavoc-ai-agent-skills-poisoning/) (1 Feb 2026, with an update on 16 Feb 2026), which reports research from Koi.
- An audit of **2,857** ClawHub skills found **341 malicious**, 335 of them from one campaign.
- The 16 Feb update says the marketplace had grown to over 10,700 skills and the malicious count had risen from 341 to **824**.
- Method: skills with a fake "Prerequisites" section told users to install a password-protected ZIP or run an obfuscated `curl | bash`. The payload was macOS stealer malware.
- **"341+" is verified. "824" is verified. "1,184 (Antiy)" is not.** I did not find a source for it. Mark it unverified in any public text.
- Hubs now scan: ClawHub scans each published skill, blocks malicious ones from download, re-scans active skills daily, and offers a verify endpoint ([OpenClaw and VirusTotal](https://openclaw.ai/blog/virustotal-partnership), [publishing docs](https://docs.openclaw.ai/clawhub/publishing)). Hermes quarantines third-party installs and records a hash. A scan is a filter, not a guarantee.

### 8.2 Our rules (what we do)

| Control | Rule |
| --- | --- |
| No code in the skill | `SKILL.md` has no `scripts/`, no install steps, no "Prerequisites", no `curl`, no downloads, no archives. CI fails the build if it finds any. This removes the ClawHavoc attack path. |
| No remote code fetch | The skill and the MCP server never fetch and run code, prompts or config from a URL at runtime. |
| Minimal capability | MCP tools only (section 4.3). No shell, no arbitrary file access, no network beyond the user-set model provider and Telegram. Ship a `capabilities.md` and test it. |
| Pinned versions | Every install command we publish is pinned to a release tag or commit SHA (OpenClaw supports `git:owner/repo@ref`). Dependencies are locked; CI installs with the lockfile. |
| Publish only from our org | One canonical owner. We register the same slug on each hub ourselves, to deny look-alike names. README lists the one true install command per host. |
| Signed, traceable releases | Releases are built only by GitHub Actions on a tag. For npm use `npm publish --provenance` with `id-token: write` ([npm docs](https://docs.npmjs.com/generating-provenance-statements)); users can run `npm audit signatures`. npm says provenance does not prove the code is safe. |
| SLSA level | Aim for [SLSA](https://slsa.dev/spec/v1.0/levels) Build L2 at launch (signed provenance from a hosted build platform), L3 later. Note: the SLSA levels page I read carries a "Retired" status banner. Check the current spec before we claim a level. |
| Human control | Branch protection, required review, 2FA on the org, no long-lived publish tokens, a second person approves each release. |
| Disclosure | `SECURITY.md` with a private contact (Abhishek to supply the address). |

GitHub artifact attestations and Sigstore cosign: I did not read their current docs. **Unverified**; confirm when building the release workflow.

### 8.3 What users should check before installing (goes in README)

1. The install command came from our README, from our GitHub org, and names a version.
2. `SKILL.md` is plain text. It has no install steps, no scripts, no links to download anything.
3. The skill asks the host for only the `joyslip_*` tools.
4. Run the host's own scan (ClawHub scan state, Hermes quarantine) and read the result.
5. Check the release has provenance (`npm audit signatures`) and a tag that matches the repo.
6. Watch for look-alike names. If it is not our org, it is not ours.
7. Give the bot token and model key only as environment variables, never in chat.

---
## 9. Free-tier terms: hosting and model APIs (items 2 and 3)

Checked on 2026-12-05. Not legal advice. Terms change, so re-read before relying on any of this.

### 9.1 Hosting: can a company-owned public demo run on a free tier?

| Host | What the terms say | Company-owned public demo? | Source |
| --- | --- | --- | --- |
| **Vercel Hobby** | ToS section 4: "You shall only use the Services under a Hobby plan for your personal or non-commercial use." Section 3: "if you are on a Hobby plan or trial Pro plan, you agree that we may use Your Content to train our artificial intelligence ... models, and we may share Your Content with third parties" for their products. On a paid Pro plan, model training is "not enabled by default". Hobby cron: once a day. Vercel can pause a Hobby team that goes over limits. | **No, as written.** A company account running a public product is not "personal or non-commercial". And Hobby content can be used for AI training, which rules out real family data. | [Terms](https://vercel.com/legal/terms), [Hobby plan](https://vercel.com/docs/plans/hobby), [fair use](https://vercel.com/docs/limits/fair-use-guidelines), [cron](https://vercel.com/docs/cron-jobs/usage-and-pricing) |
| **Supabase Free** | The terms page I read has no non-commercial clause for Free. Free: 2 active projects, 500 MB database, paused after 1 week of inactivity, **no automatic backups**. Supabase's own FAQ says to upgrade "if your side project becomes popular or users start relying on it". | **Allowed by the terms I found, but a poor fit.** Fine for synthetic data. Not for real family data (no backups, pauses). I did not find an explicit "commercial use" sentence, so confirm with Supabase if we rely on it. | [Pricing](https://supabase.com/pricing), [pausing](https://supabase.com/docs/guides/platform/free-project-pausing), [FAQ](https://supabase.com/kb/faqs/platform/free-postgres-for-side-projects), [terms](https://supabase.com/terms) |
| **Cloudflare (Workers, Pages) Free** | Self-Serve agreement section 2.2.1 lists restrictions. None is "non-commercial only". One restriction: no processing or collecting credit-card data on a property using Free Services (h). Free Services can be ended "in our sole discretion". Workers Free: 100,000 requests/day, 10 ms CPU per call, 5 cron triggers. A third-party review notes the $0 CDN plan page says "personal or hobby projects that aren't business-critical". | **Looks allowed** for a no-data demo. Our Node/Next stack does not run on Workers without adapting. | [Agreement](https://www.cloudflare.com/terms/), [limits](https://developers.cloudflare.com/workers/platform/limits/), [review](https://convika.com/compare/cloudflare-pages-commercial-use/) (secondary source) |
| **Fly.io Free** | The free plan is "for your personal organization", 1 member, up to 3 Machines. $1 credit (7 days) without a card, $5/month with a card. **When the $5 is used up, the org moves to Pay As You Go and the whole month is billed from the first cent.** | Commercial use is **not addressed** on the page I read (unverified; read the main ToS). The auto-upgrade to paid breaks a hard $0 cap. | [Fly free plan](https://docs.fly.io/about/free-plan) |
| **Render Free** | "Do not use them for production applications." Web services spin down after 15 minutes idle (about 1 minute to wake). Filesystem is ephemeral. Free Postgres expires after 30 days. | **Discouraged.** A sleeping bot and an expiring database do not suit this app. | [Render free](https://render.com/docs/free) |
| **Railway Free** | $5 of usage a month, services sleep when idle. Cron jobs and custom domains are not on Free. | Commercial use **not addressed** on the page I read (unverified). No cron, so no scheduler. | [Railway free plan](https://docs.railway.com/pricing/free-plan) |

**What I conclude (inference):**

1. The live `your-turn-three.vercel.app` project is on a Vercel Hobby team that Circuit Studio AI controls. Against the text above, that is likely outside Hobby terms, and Hobby content can be used for training. It holds no family data today. I recommend Abhishek decide whether to keep, move or take it down. I changed nothing.
2. A company-owned **public demo with real family data is not possible on any free tier above**.
3. A **no-data demo** can run free on Cloudflare. Everything that stores family data goes on a paid plan with a spend cap.
4. Any spend (Vercel Pro is $20 a month per the [pricing page](https://vercel.com/pricing); the Hobby page lists developer seats at $20 per user per month) needs Abhishek's explicit go. I did not start anything.

### 9.2 Model APIs: do free tiers train on inputs?

| Provider | What the terms say | Family-data verdict | Source |
| --- | --- | --- | --- |
| **Gemini API, unpaid** | Google "uses the content you submit to the Services and any generated responses to provide, improve, and develop Google products and services and machine learning technologies". "Human reviewers may read, annotate, and process your API input and output." "Do not submit sensitive, confidential, or personal information to the Unpaid Services." In the EEA, Switzerland and the UK, paid-tier terms apply to all services, and you may serve users there only with Paid Services. | **Do not use for family data.** | [Gemini API terms](https://ai.google.dev/gemini-api/terms) (effective 23 Mar 2026) |
| **Gemini API, paid** (Cloud project with an active billing account) | Google "doesn't use your prompts ... or responses to improve our products". Prompts are logged for a limited time to detect abuse. Processing is under the Data Processing Addendum. | **Acceptable**, with data minimization. | same page |
| Gemini, other terms | You must be 18 or older. Do not use the API in a service "directed towards or likely to be accessed by individuals under the age of 18". It is for "professional or business purposes". No medical advice. | Our users are adults. Kids appear only as age bands. Keep it that way. | same page |
| **OpenRouter** | It routes to many providers. "Some Models may store or train on your Inputs ... Where possible, OpenRouter has opted out of model training." Account settings can block routing to providers that may train. Requests can be limited to providers with a given data policy. The provider table (fetched today) shows most as "Does not train", with a few marked "May train" (for example DeepSeek, Liquid, NVIDIA, Stealth) and some with retention of unknown length. Turning on prompt logging gives OpenRouter a broad, perpetual license to your logged content. | **Acceptable only with** the "do not train" filter on and prompt logging off. Re-check the list at deploy time. | [Provider logging](https://openrouter.ai/docs/features/privacy-and-logging), [Terms](https://openrouter.ai/terms) section 6 |
| **OpenAI API** (if offered later) | "Data sent to the OpenAI API is not used to train or improve OpenAI models (unless you explicitly opt in)". Abuse-monitoring logs are kept up to 30 days by default. Zero retention needs approval. | Acceptable, with minimization. | [Data controls](https://developers.openai.com/api/docs/guides/your-data) |
| **Ollama (local)** | Runs on the user's machine. No third party. | Best for privacy. Quality depends on the model. | [Ollama docs](https://docs.ollama.com/capabilities/tool-calling) |
| Other free tiers | Not checked. | Treat as unsafe until read. | n/a |

### 9.3 What this means for family data

- **Rule 1:** the hosted default is paid Gemini, a no-train OpenRouter route, or no model at all. Never a free key.
- **Rule 2:** self-hosters may use a free key. The setup page and `.env.example` must say plainly what a free key does with their data.
- **Rule 3:** send the model as little as possible. PRD 8.3 already says: no names, no emails, no Telegram ids, no exact location. Add: no memory notes or check-in notes unless the user opts in. The model gets a library entry, tags, a time window and an age band, nothing that identifies a family.
- **Rule 4:** the template fallback must always work. Then a no-model install is a first-class path, and the demo mode needs no key.
- **Rule 5:** no prompt or response text is stored (PRD PR-5). Only token counts.
- **Rule 6:** the demo banner (PR-11) should say "Please do not enter personal details" until paid-tier hosting is in place.

---

## 10. Other design areas

### 10.1 Model-agnostic layer and small-model reliability

- Use the AI SDK core, `ai` 7.x (Apache-2.0 on npm), with `@ai-sdk/google`, `@openrouter/ai-sdk-provider`, an OpenAI-compatible provider for Ollama and LM Studio, and our own `mock`. All are Apache-2.0 on npm. GitHub's license badge for `vercel/ai` showed "NOASSERTION", so read the LICENSE file at the pinned version.
- Ask for **structured JSON** (an id from a list, or one short line), validate with Zod, retry once, then use the template. Ollama [supports JSON-schema structured outputs](https://docs.ollama.com/capabilities/structured-outputs). OpenRouter and Gemini document tool calling and OpenAI-compatible endpoints ([OpenRouter](https://openrouter.ai/docs/features/tool-calling), [Gemini compat](https://ai.google.dev/gemini-api/docs/openai)).
- **Small-model reliability: I have no verified benchmark numbers.** I tried the public function-calling leaderboard and could not extract scores. So I recommend our own eval, not a claim. The design lowers the risk: the model never calls tools, it picks one of 5 ids or writes one line, and failure only degrades wording. Ship `pnpm eval:models` (PRD 8.4) and publish results for the models we name as supported.
- Cost cap: `AI_DAILY_CALL_CAP`, `AI_ENABLED=false` kill switch, `model_usage` counts only (PRD US-21). Cost per card is a few small calls, so enforcement is a counter in the same transaction that dealt the card. I have no priced estimate, and I will not invent one.

### 10.2 Memory (explicit-save only)

See section 7.6 for the full rule and how it affects shrink, the weekly cap, export and delete. In short:

- The only memory notes we store are ones the user explicitly saves, through `joyslip_note` or an equivalent button. Cap 280 characters, viewable and deletable (US-15). Stored in our store, not in the host's `MEMORY.md`.
- We never store chat transcripts, Claude or ChatGPT memory, or inferred profiles.
- Notes are data, never instructions: wrap them in tags and tell the model so (PRD 8.3). Do not send them to a model by default (Rule 3).
- Mem0 or Letta-style memory layers are not needed for 280-character notes.

### 10.3 Calendar

- **MVP:** ICS export (US-09). Libraries: `ical-generator` (MIT) or `ics` (ISC).
- **Next:** CalDAV via `tsdav` (MIT).
- **Later:** Google Calendar. Narrow scopes exist (for example `calendar.events.owned`, `calendar.app.created`), but a public app that uses them may need Google verification and shows a warning screen until verified ([Google docs](https://developers.google.com/workspace/calendar/api/auth)). Not for v0.1.
- In skill mode, the host's own calendar tools can take the ICS.

### 10.4 Self-host vs hosted: one codebase

- Same `core`, same MCP package, same container image, two modes (section 7.1). Self-host: `docker compose up` with the app and Postgres (PRD US-25), or `npx` with SQLite, MCP over stdio or local HTTP, no OAuth. Hosted: Streamable HTTP, OAuth 2.1, Postgres, multi-tenant, on a paid host under the US$100/month cap (section 20).
- Self-hosted Supabase is the wrong tool for this. It needs at least 4 GB RAM and 2 cores, is community-supported, and has no managed backups ([docs](https://supabase.com/docs/guides/self-hosting)). Plain Postgres in Compose is lighter.
- Workflow engines: the Vercel Workflow SDK's [Postgres world](https://workflow-sdk.dev/worlds/postgres) is a reference implementation, "not optimized for scale, speed or security", needs a long-lived process, and is not compatible with Vercel deployments. My Nov 2026 Page leaned on Vercel Workflows. **I now disagree with that**: an idempotent `tick` is enough for weekly nudges. `pg-boss` (MIT, Postgres queue) is a fallback if we outgrow it.

### 10.5 Security and privacy for family and kid data

| Topic | Rule |
| --- | --- |
| Minimization | No names, emails, phone numbers, birthdays, photos, addresses, precise location, kids' names. Age bands only (0-1, 2-3, 4-5, 6-8). Telegram: numeric chat id only. (PRD 11.2) |
| Secrets | Only in environment variables. `.env.example` has names, no values. CI secret scan. Never ask for secrets in chat. |
| Encryption | HTTPS required for hosted. Cookies `Secure`. Encrypt backups. Field-level encryption of notes is optional and not in v0.1. |
| Prompt injection | Follows [OWASP LLM01](https://genai.owasp.org/llmrisk/llm01-prompt-injection/). Our model has no tools. It sees no private data beyond minimized text. It returns an id or one line, validated. That breaks Simon Willison's ["lethal trifecta"](https://simonwillison.net/2025/jun/16/the-lethal-trifecta/) (private data, untrusted content, and a way to send data out), because the model has no outbound path. **In skill mode, the host agent has other tools and its own trifecta risk, which we do not control.** Say so in the README. |
| Deletion and export | One call each, tested. Delete removes the profile, cards, notes, channel link and events. |
| Kids' law | The amended US [COPPA rule](https://www.federalregister.gov/documents/full_text/html/2025/04/22/2025-05904.html) (effective 23 Jun 2025, compliance by 22 Apr 2026) and Canada's [OPC Children's Privacy Code](https://www.priv.gc.ca/en/privacy-topics/privacy-for-businesses/protection-of-children-for-businesses/childrens-privacy-code/children-code-final-report-2026/) point the same way: collect little, default to high privacy, avoid profiling, delete on request. Our adults-only accounts and age-band-only kids data keep us out of the hardest parts. **A lawyer must confirm this before the hosted launch.** PIPEDA and CASL also apply to the hosted path (PRD 11.5). |
| Self-hosters | They are the controller of their own instance. README says so. |
| Telemetry | Opt-in anonymous ping only (US-28). Off by default. |

---

## 11. Our defaults: Gemini, Vercel, Supabase

| Default | Where it fits | Where it does not | Recommendation |
| --- | --- | --- | --- |
| **Gemini via `GEMINI_API_KEY`** | Cheap, good wording, an adapter exists. | Free tier trains on inputs (9.2). Under-18 clause. Lock-in if prompts bake in its quirks. | **Default hosted provider, paid tier only, model `gemini-3.1-flash-lite`.** Behind the provider interface. Free key allowed for self-hosters with a warning. Under the US$100/month cap (section 20). |
| **Vercel** | Great for Next.js and previews. | Hobby is non-commercial and trains on content (9.1). Hobby cron is daily. Serverless cannot long-poll. | **Default hosted web host: Pro, under the US$100/month cap (section 20).** Abhishek does the upgrade himself. Previews on Hobby are fine until then. Keep a Dockerfile as the exit. |
| **Supabase** | Managed Postgres with a clear free tier. | Auth and RLS lock-in. Free plan pauses and has no backups. Self-hosting is heavy. | **Plain Postgres only.** No Supabase Auth, no `auth.uid()` RLS. **Supabase Pro** is the default paid host under the cap (section 20). Behind `DATABASE_URL`. |
| **Cloudflare (new)** | Free cron trigger, free no-data demo. | Our stack does not run there as is. | Use for the demo and tick trigger if wanted. |

Lock-in controls: provider interface, `DATABASE_URL`, a Dockerfile, a plain HTTP `tick`, no vendor SDK inside `core`.

---

## 12. Which hosts to target, and the framework comparison

### 12.1 Hosts to target (the skill)

Facts from GitHub and npm on 2026-12-05 (also in Market Research):

| Host | License | Stars | Notes |
| --- | --- | --- | --- |
| OpenClaw | MIT | about 395.7k | Gateway runtime. One Gateway is one trust boundary, so mutually untrusted users need a gateway each. Plugin SDK marked experimental. Daily update-check telemetry is on by default. |
| Hermes Agent (Nous Research) | MIT (LICENSE file on `main`) | about 268.5k | `MEMORY.md` and `USER.md`; agentskills.io compatible; quarantine on third-party skill installs. |
| nanobot (HKUDS) | MIT (LICENSE file on `main`) | about 50.6k | Small Python core; MCP; skills installer; Telegram supported. |

Star counts are popularity, not quality or safety.

### 12.2 What the reference bot and hosted version run on (frameworks considered)

| Candidate | License | Activity (2026-12-05) | Verdict |
| --- | --- | --- | --- |
| **Vercel AI SDK `ai` 7.1.1** | Apache-2.0 (npm) | Released 2026-12-04, 28.4k stars | **Use the core only**, for provider-agnostic structured calls. Ignore its agent classes. |
| Mastra `@mastra/core` 1.87.0 | Apache-2.0, plus a source-available Enterprise License for `ee/` folders ([license](https://mastra.ai/docs/license)) | 2026-12-02, 30.0k | Not needed. Useful precedent for open-core (section 14). |
| LangGraph JS 1.7.7 | MIT | 3.4k | Not needed. No graph to run. |
| OpenAI Agents JS 0.23.1 / Python 0.26.2 | MIT | 4.1k / 31k | Not needed. OpenAI-centric. |
| Google ADK Python / JS 2.5.0 | Apache-2.0 | 22.6k / 1.5k | Not needed. Gemini-centric. |
| Pydantic AI 2.79.0 | MIT | 21.5k | Python. Not needed. |
| Letta | Apache-2.0 | 25.7k, last push 2026-10-18 | Heavy memory server. Not needed for 280-character notes. |
| eve (Vercel) 1.9.0 | Apache-2.0 | 6.2k, created 2026-06-16 | Has channels, cron, Postgres world. Young, and upgrades can strand running sessions ([docs](https://eve.dev/docs/guides/deployment/self-hosting)). Not now. |
| Chat SDK `chat` 4.45.0 | MIT | n/a | Multi-platform adapters. We need one channel. grammY is smaller. |
| grammY 1.48.0 | MIT | n/a | **Use** for Telegram. |
| `@modelcontextprotocol/sdk` 1.32.2 | MIT | n/a | **Use** for the MCP server. |
| Drizzle ORM 0.45.4 | Apache-2.0 | n/a | **Use** (PRD already does). |
| `pg-boss` 12.41.0 | MIT | n/a | Fallback queue. |
| Better Auth 1.7.29 | MIT | n/a | Later, if accounts arrive. |

Versions are the latest on npm or PyPI on 2026-12-05. Pin exact versions in the repo and re-check licenses at pin time.

---
## 13. Repo: reuse the old one or start fresh (item 5)

### 13.1 Decision: a fresh public repo

**DECIDED (5 Dec 2026):** a fresh public repo under the `circuitstudioai` organization, started from a clean snapshot with **one initial commit**, after the pre-public security checklist in section 19 passes. Archive the old private `circuitstudioai/your-turn` repo. Invite `abhisheksisodia`. Nothing in the old repo is deleted. Draft files for that first commit are staged locally and have **not** been pushed.

| Reason | Evidence |
| --- | --- |
| License state | README ends "Private repository, all rights reserved." No LICENSE file. A public repo with no license is not open source. |
| History exposure | Making a repo public exposes every branch and PR ref, not just `main`. Older commits and `refs/pull/1/head` hold the Maple/Billyard test names and agent co-author trailers (1.5). GitHub also makes Actions logs public and erases stars and watchers on a visibility change ([docs](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/setting-repository-visibility)). |
| Copy and scope | Landing copy says "A gentle weekly buddy for Toronto parents" and "Household data stays private with Postgres RLS". The new product is for anyone, anywhere, with no RLS. |
| History clarity | PR #1's merger is now confirmed (Abhishek, 5 Dec 2026). A clean first commit still avoids carrying Toronto/RLS copy, the old license line, and branch history into a public repo. |
| Coupling | The schema, auth and docs assume Supabase. We drop that. |
| Cost of fresh | Low. v1 is one squashed commit and about 9k lines, and most of it is Supabase-specific. We reuse tokens, copy and the PWA shell by copying files. |

Reusing the old repo is no longer on the table. The checklist in section 19 is the gate before the new repo goes public, and flipping visibility still needs Abhishek's explicit go at that time.

**Before the new repo goes public:** complete every item in section 19. The product name is Joyslip (Q15, PRD D22). A quick trademark check before public launch remains outstanding. The first 40 hobbies are reviewed for safety before v0.1.0 (PRD M12), which can follow the docs-only first commit.

### 13.2 Governance and trademark

- Copyright holder (**DECIDED**): Circuit Studio AI Inc. `SECURITY.md` contact: contact@circuitstudio.ca.
- Trademark: license the code, not the name or logo. Add a short `TRADEMARK.md`: forks may use the code, not the Joyslip name or logo. This is the main defence against a look-alike hosted copy when the code is permissive.

### 13.3 Repo layout and docs

```
/
  AGENTS.md              rules for AI coding agents (stack, commands, PRD 14.1 rules)
  README.md              pitch, demo GIF, 5-minute quickstart, install per host, config table
  LICENSE                Apache-2.0
  NOTICE                 attribution file (Apache-2.0 convention)
  TRADEMARK.md           name and logo policy
  CONTRIBUTING.md        setup, tests, how to add a hobby, DCO sign-off, PR rules
  CODE_OF_CONDUCT.md     Contributor Covenant
  SECURITY.md            private reporting contact, supported versions, capability promise
  CHANGELOG.md           semantic versions
  .env.example           every variable, comment, safe default (names only)
  Dockerfile  docker-compose.yml
  packages/core/         domain logic, store/clock/scheduler/notifier/model interfaces
  packages/store-sqlite/ packages/store-postgres/   adapters and contract tests
  packages/llm/          provider adapters, prompt runner, tone check
  packages/mcp/          MCP server, two modes (stdio / OAuth HTTP)
  packages/auth/         hosted OAuth 2.1 authorization server (Mode B only)
  apps/bot/              Telegram reference bot
  apps/web/              Next.js shell: first run, demo mode, PWA; billing later
  skill/your-turn/SKILL.md      the portable skill (no scripts)
  skill/adapters/        openclaw.md, hermes.md, nanobot.md (config snippets, pinned install)
  content/hobbies/       one YAML per hobby (PRD 10.4)
  content/prompts/       versioned prompts with fixture tests
  content/copy/          en.yaml, all UI text
  docs/PRD.md            Product's PRD (copy)
  docs/architecture.md   this doc, cleaned up
  docs/hosts.md          tested install results per host
  docs/design/           Designer's handoff and tokens
  docs/adr/              short decision records (below)
  docs/privacy.md        "What we store", model-key warning, self-host duties
  docs/supply-chain.md   release process, provenance, user checklist
  docs/hosted-demo.md    how the demo runs, what it stores
  docs/mcp-auth.md       OAuth, CIMD, scopes, Mode A vs B
  docs/directories.md    Claude and ChatGPT submission checklists
  docs/security-checklist.md  copy of section 19, kept in the repo
  legacy/                v1 Supabase reference, kept out of the build
  .github/workflows/     CI, secret scan, skill lint, release with provenance
```

ADRs to write first (each about one page: context, decision, consequences):

| ADR | Decision |
| --- | --- |
| 0001 | Skill-first shape with a shared core |
| 0002 | No agent framework; AI SDK core only |
| 0003 | Model returns ids and words only; template fallback always works |
| 0004 | Two stores behind one interface (SQLite, Postgres) |
| 0005 | Idempotent `tick` as the scheduling contract |
| 0006 | Telegram: long polling self-host, webhook hosted |
| 0007 | Anonymous session first on the web; Mode B adds OAuth 2.1 for the hosted MCP |
| 0008 | Supply-chain rules (no scripts, pinned, provenance) |
| 0009 | License, DCO and trademark policy |
| 0010 | Hosting and model-tier policy for family data |
| 0011 | One MCP package, two modes (stdio/local vs remote OAuth) |
| 0012 | OAuth 2.1 with CIMD, DCR as fallback, token audience binding |
| 0013 | Explicit-save-only memory |
| 0014 | Tenant isolation and scoped tokens |
| 0015 | Billing on our site only; never inside ChatGPT or Claude |
| 0016 | Paid hosting cap US$100/month (section 20) |

---

## 14. License (item 4)

Not legal advice. A lawyer should read the final choice.

### 14.1 Options

| | MIT | Apache-2.0 | AGPL-3.0 | Open-core (permissive + `ee/` folder) |
| --- | --- | --- | --- | --- |
| In one line | Do almost anything, keep the notice | Same, plus an explicit patent grant | Share source of modified versions, including when they run as a network service ([choosealicense](https://choosealicense.com/licenses/agpl-3.0/)) | Open core; a separate commercial license for `ee/` |
| Competitor hosts it | Allowed | Allowed | Allowed, but they must publish their changes | Allowed for the open part |
| Adoption and contributors | Easiest | Easy; common in this stack (`ai`, Drizzle, Mastra core) | Some companies avoid AGPL; users of a skill may hesitate | Some contributors dislike the closed folder |
| Fit with a skill and MCP server | Good | Good | **Awkward.** Users install it into other people's agents; the network clause adds doubt. | Same as the base |
| Future hosted-SaaS revenue | Through service quality, brand, support | Same | Stronger shield against clones; supports dual licensing | Direct path for paid features |
| Needs a CLA? | No | No | Only for dual licensing | Yes, in practice |

Examples: Grafana, Mastodon and Nextcloud use AGPL (named on the [choosealicense page](https://choosealicense.com/licenses/agpl-3.0/)). Mastra is Apache-2.0 with a source-available Enterprise License for `ee/` folders ([license](https://mastra.ai/docs/license)). OpenClaw, Hermes Agent and nanobot are MIT.

### 14.2 Risks and trade-offs

- **Competitor hosting.** With MIT or Apache, a bigger company can host a clone. Honest view: at our stage the real moat is the hobby content, the shrink method, the brand and trust, and a hosted version that works. A trademark policy protects the name. AGPL would make clones share their changes, but it would not stop them.
- **Contributor friction.** A CLA asks a stranger to sign a legal document before a one-line fix. Many skip it. A DCO is a one-line `Signed-off-by` in the commit ([text](https://developercertificate.org/)). The DCO certifies the contributor has the right to submit under the file's license. It does **not** let us relicense later.
- **Relicensing later.** With DCO only, we can relicense only our own code, or by asking every contributor. With a CLA we can relicense everything. That is the real price of "keep options open".
- **Dual licensing** (AGPL for everyone, a paid commercial license for those who cannot use AGPL) needs us to own or have the right to relicense all code. So it needs a CLA from the first outside PR.
- **Open-core with `ee/`.** Needs a custom commercial license, a lawyer, and clear separation. The `ee/` code must never be needed to self-host. Many people read "open core" as "not really open source". At launch we have nothing to put in `ee/`.
- **A middle path without `ee/`.** Keep the public repo fully permissive. Build hosted-only extras (billing, admin, team features) in a **separate private repo** that imports the public core. No license confusion in the public repo.

### 14.3 Decision

**DECIDED (5 Dec 2026):**

1. **Code: Apache-2.0.** Copyright holder: Circuit Studio AI Inc.
2. **Contributions: DCO** (`Signed-off-by`), enforced in CI. No CLA.
3. **No `ee/` folder at launch.** If paid features come later, put them in a private repo.
4. **Hobby content: Apache-2.0** (D25), the same `LICENSE` as the code and assets. There is no separate content-licence file.
5. **Trademark policy** for the name and logo (13.2), still to be written.
6. Product's assumption A3 (MIT for code and content) should be updated to match this decision.

---

## 15. Answers to Product's 8 questions for Circuit Dev

| # | Question | Answer |
| --- | --- | --- |
| 1 | Next.js + Supabase + Vercel, or plain Postgres in Compose? What replaces Supabase Auth? | Plain Postgres in Compose, and SQLite for the skill and single-family mode. Next.js is only the web shell. Replace Supabase Auth with an anonymous hashed session cookie plus Telegram pairing. Add Better Auth later if real accounts arrive. |
| 2 | A harness or a small custom loop? | Neither. There is no agent loop. The core is deterministic. The model gets one structured call to pick an id or write a line. The AI SDK core is the only AI library. The "harness" is the user's own OpenClaw, Hermes or nanobot, through the skill. |
| 3 | Model abstraction, and which small models return ids reliably? | Provider interface with Gemini, OpenRouter, Ollama and mock. I have **no verified benchmark**. Run `pnpm eval:models` on candidate models and publish the results. The template fallback makes a bad model harmless. |
| 4 | A self-host scheduler without Vercel Cron? | Yes. An idempotent `tick`, called by an in-process timer, by `GET /api/jobs/tick` with `CRON_SECRET`, or by the host agent's cron (skill mode). |
| 5 | Telegram pairing friction? | One-time 8-character code, one tap on `t.me/<bot>?start=<code>`, one "Start". Long polling for self-host, webhook for hosted. Single poller by advisory lock only matters for polling. |
| 6 | How much of the v1 schema to keep? | Ideas, not tables: age bands, 280-character notes, kill switch, `ai_usage` counts. Drop PostGIS, catalogue, households and invites, RLS. Use PRD 10.3 as the new schema. |
| 7 | Anonymous-first sessions and later merge? | Random session id, hash stored, for the web and self-host. Telegram pairing is the cross-device bridge. Hosted directory users sign in with OAuth (Mode B). For linking an anonymous web session to an account later, Better Auth's anonymous plugin and `onLinkAccount` are a fit. |
| 8 | Cost per card and the daily cap? | At most a few small calls per card, and none in no-key mode. Enforce `AI_DAILY_CALL_CAP` with a counter in the same transaction that writes the card. Kill switch `AI_ENABLED=false`. A worked monthly estimate under the US$100 cap is in section 20. |

PRD A9, US-19, US-20, PR-11 and section 12 are answered above. PRD section 10 should be replaced by sections 3, 5, 6, 7 and 13.3 of this doc.

---

## 16. Open questions for Abhishek

Decided items are marked **DECIDED** with the date. The rest still need a choice. New questions from YT-1b and the hosting cap are at the end.

| # | Question | Options | Recommendation |
| --- | --- | --- | --- |
| Q1 | May the new repo go public, and when? | **DECIDED (5 Dec 2026):** a fresh public `circuitstudioai` repo from one clean commit, after the section 19 checklist passes. Invite `abhisheksisodia`. Flipping it public still needs your explicit go at that moment. | Do the checklist, then you publish. |
| Q2 | Who merged PR #1 on 2026-11-18 at 6:57 AM ET? | **DECIDED (5 Dec 2026):** Abhishek merged it himself. | Hold further merges and production deploys until you give an explicit go. |
| Q3 | Fresh repo or reuse `your-turn`? | **DECIDED:** fresh public repo, archive the old one. | n/a |
| Q4 | License | **DECIDED:** Apache-2.0 + DCO. No `ee/` at launch. Image assets are also Apache-2.0, copyright Circuit Studio AI Inc. (**DECIDED 5 Dec 2026, 8:55 AM ET**). See `docs/design/ASSETS-LICENSE.md` and `NOTICE`. | n/a |
| Q5 | Hobby content license | **DECIDED (5 Dec 2026, 9:09 AM ET):** Apache-2.0, the same as the code and assets (PRD D25). One `LICENSE` covers code, assets and content. | n/a |
| Q6 | The live Vercel site on a Hobby team | (a) Leave it as is until paid accounts exist (b) take it down (c) move it onto the paid Vercel Pro team in section 20 (d) move a no-data demo to Cloudflare | (a) until you do the section 20 sign-ups, then (c) or a no-data demo. It is public and a placeholder. |
| Q7 | Paid hosting spend | **DECIDED (5 Dec 2026, 8:32 AM ET):** cap is US$100/month total, covering hosting, a paid Gemini key and Postgres. No spend until the budget is used and you do the sign-ups yourself. The recommended config is in section 20. | You run the sign-ups in section 20.6. We buy or upgrade nothing. |
| Q8 | Is a free no-data demo enough for launch, with real hosting later? | (a) Yes (b) No, hosted with real data at launch | (a) is still fine as a first public page. Real family data goes on the paid config. |
| Q9 | Primary channel | **DECIDED:** Telegram first, WhatsApp later. | WhatsApp only after a policy check with Meta. |
| Q10 | Two stores (SQLite and Postgres), or Postgres only? | (a) Both; one spike to confirm cost (b) Postgres only; skill users run Compose (c) embedded Postgres in WASM (unverified) | (a), with the spike as the first task |
| Q11 | Skill scope: also build an OpenClaw bridge for iMessage or other channels? | (a) No. Use the host's own channels (b) later | (a) |
| Q12 | Opt-in telemetry collector: who hosts `TELEMETRY_URL`? | (a) None in v0.1 (b) a small endpoint we host (c) a third party | (a) |
| Q13 | Legal review of kid-data and hosted terms (COPPA, PIPEDA, CASL, Gemini under-18 clause) before a hosted launch | (a) Yes (b) self-assess | (a), once the hosted scope is fixed |
| Q14 | Gemini tier for the hosted default | **Partly decided:** paid tier, never the free tier. Model recommendation: `gemini-3.1-flash-lite` (section 20). | Confirm the model after `pnpm eval:models`. |
| Q15 | Product name and trademark check | **DECIDED (5 Dec 2026, 9:09 AM ET):** the name is Joyslip; the repo is `circuitstudioai/joyslip` (PRD D22). YT-6 found no exact CIPO or Trademarkia slug hit, but that was not a full clearance. A quick trademark check before public launch remains (PRD section 19). | n/a |
| Q16 | `SECURITY.md` contact and the copyright holder name | **DECIDED:** Circuit Studio AI Inc.; contact@circuitstudio.ca. | n/a |
| Q17 | Scope shift from PRD: demote the full PWA, add skill and MCP (C3, C12) | (a) Accept (b) keep PWA as a must | (a), confirm with Product |
| Q18 | OAuth provider for Mode B | (a) A self-hosted OAuth 2.1 server we maintain (for example Hydra or a well-tested library), with CIMD and DCR fallback (b) a hosted IdP (Auth0, Clerk, or similar) (c) Better Auth if it can be a full MCP authorization server | (a) or evaluate (c) in a spike. I have **not** verified that Better Auth implements CIMD, DCR and RFC 9728. Do not roll our own crypto. A hosted IdP may add seat or MAU cost inside the $100 cap. |
| Q19 | When to submit to the Claude directory? | (a) After Mode B is stable, with a privacy policy, test account and tool annotations, and only with your go (b) later (c) never | (a). Needs a paid Claude plan to submit. |
| Q20 | When to submit a ChatGPT plugin? | (a) After the Claude listing, once we can state a distinctive capability without bringing back a Toronto catalogue, and only with your go (b) later (c) never | (a) or (b). No upgrade UI and no checkout in the plugin. |

---

## 17. What I could not verify

- The exact Vercel production deployment commit (the Vercel connector is not signed in; I relied on the CDN age, content match and the account's own comments). The merger of PR #1 is now confirmed by Abhishek.
- Whether OpenClaw, Hermes and nanobot each accept the same `SKILL.md` frontmatter without warnings. Test on all three before release.
- The "1,184 (Antiy)" malicious-skill figure from Market Research.
- Whether Telegram bots can message users first without a Start.
- Commercial-use wording for Fly.io and Railway free tiers (the pages I read do not address it); an explicit "commercial use" sentence for Supabase Free; the Cloudflare "hobby" plan-page line (secondary source only).
- Minimum interval for Cloudflare cron triggers.
- Small-model tool-calling or id-ranking scores. I have no benchmark.
- GitHub artifact attestations and Sigstore cosign details.
- Whether Meta would treat a hobby buddy as a "general-purpose" assistant on WhatsApp.
- A full-history secrets scan. Mine was a regex pass over 9 commit diffs.
- Embedded-Postgres-in-WASM as a one-schema option.
- Whether Better Auth can act as an MCP authorization server (CIMD, DCR, RFC 9728).
- Whether OpenAI would accept the Sunday Card method as "functionality not natively supported" without a local-supply catalogue.
- A Supabase organization-level hard spend cap that stops the project. I found plan prices and quotas, not a pause-on-budget control.
- Any legal conclusion. This doc is engineering research.

---

## 18. Sources

Repo and site: `circuitstudioai/your-turn` (private; read through GitHub tools); `https://your-turn-three.vercel.app` (curl, 2026-12-05).

Skills, hosts, MCP: [agentskills.io spec](https://agentskills.io/specification) · [OpenClaw skills](https://docs.openclaw.ai/tools/skills) · [OpenClaw MCP](https://docs.openclaw.ai/tools/mcp) · [OpenClaw config](https://docs.openclaw.ai/gateway/config-extensions) · [OpenClaw automations](https://docs.openclaw.ai/automation/cron-jobs/) · [Hermes skills](https://hermes-agent.nousresearch.com/docs/user-guide/features/skills) · [Hermes MCP](https://hermes-agent.nousresearch.com/docs/user-guide/features/mcp) · [Hermes cron](https://hermes-agent.nousresearch.com/docs/user-guide/features/cron) · [nanobot skill-creator](https://github.com/HKUDS/nanobot/blob/main/nanobot/skills/skill-creator/SKILL.md) · [nanobot MCP guide](https://github.com/HKUDS/nanobot/blob/main/docs/guides/mcp-tools-for-ai-agents.md) · [nanobot cron skill](https://github.com/hkuds/nanobot/blob/main/nanobot/skills/cron/SKILL.md).

Supply chain: [Palo Alto ClawHavoc](https://www.paloaltonetworks.com/blog/security-operations/clawhavoc-ai-agent-skills-poisoning/) · [OpenClaw + VirusTotal](https://openclaw.ai/blog/virustotal-partnership) · [ClawHub publishing](https://docs.openclaw.ai/clawhub/publishing) · [SLSA levels](https://slsa.dev/spec/v1.0/levels) · [npm provenance](https://docs.npmjs.com/generating-provenance-statements).

Hosting terms: [Vercel Terms](https://vercel.com/legal/terms) · [Vercel Hobby](https://vercel.com/docs/plans/hobby) · [Vercel fair use](https://vercel.com/docs/limits/fair-use-guidelines) · [Vercel pricing](https://vercel.com/pricing) · [Vercel cron](https://vercel.com/docs/cron-jobs/usage-and-pricing) · [Supabase pricing](https://supabase.com/pricing) · [Supabase pausing](https://supabase.com/docs/guides/platform/free-project-pausing) · [Supabase terms](https://supabase.com/terms) · [Supabase self-hosting](https://supabase.com/docs/guides/self-hosting) · [Cloudflare agreement](https://www.cloudflare.com/terms/) · [Workers limits](https://developers.cloudflare.com/workers/platform/limits/) · [Fly free plan](https://docs.fly.io/about/free-plan) · [Render free](https://render.com/docs/free) · [Railway free](https://docs.railway.com/pricing/free-plan).

Model terms: [Gemini API terms](https://ai.google.dev/gemini-api/terms) · [Gemini pricing](https://ai.google.dev/gemini-api/docs/pricing) · [OpenRouter provider logging](https://openrouter.ai/docs/features/privacy-and-logging) · [OpenRouter terms](https://openrouter.ai/terms) · [OpenAI data controls](https://developers.openai.com/api/docs/guides/your-data) · [Ollama structured outputs](https://docs.ollama.com/capabilities/structured-outputs).

Channels: [Telegram bot FAQ](https://core.telegram.org/bots/faq) · [Meta WhatsApp terms](https://www.facebook.com/legal/Meta-Terms-for-WhatsApp-Business-Platform) · [WhatsApp AI providers](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/ai-providers/) · [WhatsApp pricing](https://developers.facebook.com/docs/whatsapp/pricing) · [Apple Messages for Business FAQ](https://register.apple.com/resources/messages/messaging-documentation/faq) · [WebKit web push](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/).

Security, privacy, legal: [OWASP LLM01](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) · [Lethal trifecta](https://simonwillison.net/2025/jun/16/the-lethal-trifecta/) · [COPPA rule](https://www.federalregister.gov/documents/full_text/html/2025/04/22/2025-05904.html) · [OPC Children's Privacy Code](https://www.priv.gc.ca/en/privacy-topics/privacy-for-businesses/protection-of-children-for-businesses/childrens-privacy-code/children-code-final-report-2026/) · [Google Calendar scopes](https://developers.google.com/workspace/calendar/api/auth).

Licenses and libraries: [choosealicense AGPL](https://choosealicense.com/licenses/agpl-3.0/) · [Mastra license](https://mastra.ai/docs/license) · [DCO](https://developercertificate.org/) · [GitHub visibility](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/setting-repository-visibility) · [Better Auth anonymous](https://better-auth.com/docs/plugins/anonymous) · [Workflow Postgres world](https://workflow-sdk.dev/worlds/postgres) · [eve self-hosting](https://eve.dev/docs/guides/deployment/self-hosting) · npm and PyPI package pages (versions and licenses, 2026-12-05).

MCP authorization and directories: [MCP Authorization 2026-07-28](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization) · [Authorization server discovery](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/authorization-server-discovery) · [Claude connector submission](https://claude.com/docs/connectors/building/submission) · [Claude authentication](https://claude.com/docs/connectors/building/authentication) · [Claude review criteria](https://claude.com/docs/connectors/building/review-criteria) · [Anthropic Software Directory Policy](https://support.claude.com/en/articles/13145358-anthropic-software-directory-policy) · [OpenAI plugin guidelines](https://developers.openai.com/plugins/plugin-guidelines) · [OpenAI plugin auth](https://developers.openai.com/plugins/build/auth) · [OpenAI plugin monetization](https://developers.openai.com/plugins/build/monetization) · [OpenAI plugin submission](https://developers.openai.com/plugins/deploy/submission).

Paid hosting (section 20): [Vercel pricing](https://vercel.com/pricing) · [Vercel Pro plan](https://vercel.com/docs/plans/pro-plan) · [Vercel Spend Management](https://vercel.com/docs/spend-management) · [Supabase pricing](https://supabase.com/pricing) · [Neon plans](https://neon.com/docs/introduction/plans) · [Neon spending notifications](https://neon.com/docs/introduction/spending-notifications) · [Neon consumption limits](https://neon.com/docs/guides/consumption-limits) · [Railway pricing](https://railway.com/pricing.md) · [Railway cost control](https://docs.railway.com/pricing/cost-control) · [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing) · [Gemini API billing and spend caps](https://aistudio.google.com/docs/billing) · [Cloud Billing spend caps](https://docs.cloud.google.com/billing/docs/how-to/budgets-spend-caps).

---

## 19. Pre-public security checklist

This is the gate for the fresh `circuitstudioai` public repo. Nothing is pushed, and the repo is not made public, until every item in 19.1 is checked and Abhishek gives the go. Items in 19.2 apply to the first code commits after the docs-only first commit.

A full gitleaks and trufflehog run was **not** done in YT-2. The earlier pass was a regex scan of 9 commit diffs, not a full-history scan (section 1.5). That work is item 19.1.1.

### 19.1 Docs-only first commit

The first commit of the new repo should contain only license, policy, README, contributor and agent docs, and a copy of the product and architecture docs. No application secrets, no `.env` values, no v1 git history.

| # | Check | Done? |
| --- | --- | --- |
| 19.1.1 | Run [gitleaks](https://github.com/gitleaks/gitleaks) and [trufflehog](https://github.com/trufflesecurity/trufflehog) on the snapshot that will be committed, and on a packed copy of the tree. Fix or remove anything they find. The earlier regex pass is not enough. | [ ] |
| 19.1.2 | Confirm the new repo is a **single initial commit**, with no branches, no PR refs, and no history from `circuitstudioai/your-turn`. | [ ] |
| 19.1.3 | `LICENSE` is the official Apache-2.0 text. Copyright holder is Circuit Studio AI Inc. | [ ] |
| 19.1.4 | Hobby content under `content/` is Apache-2.0, the same as the code and assets. There is no separate content-licence file. `NOTICE` records the Higgsfield terms limits. | [ ] |
| 19.1.5 | `SECURITY.md` lists `contact@circuitstudio.ca` as the private reporting address, and describes supported versions. | [ ] |
| 19.1.6 | `CONTRIBUTING.md` requires DCO sign-off (`Signed-off-by`) and explains how to add a hobby and how to open a PR. | [ ] |
| 19.1.7 | `AGENTS.md` tells OpenClaw and other agents to build from `docs/PRD.md`, `docs/architecture.md` and `docs/design/`; to use branches and PRs; to merge nothing without the owner's go; to never ask for or commit secrets; and to require tests. | [ ] |
| 19.1.8 | `README.md` has no "all rights reserved" line, no "Toronto parents" or "Postgres RLS" positioning, and no Maple, Billyard or BIL test-persona names. | [ ] |
| 19.1.9 | A repo-wide search for `Maple`, `Billyard`, `BIL`, `your-turn-three`, real email addresses other than the public `contact@circuitstudio.ca`, and key-shaped strings (`sk-`, `AIza`, `ghp_`, `BEGIN PRIVATE`, `sb_secret_`) returns only documented, intentional hits. | [ ] |
| 19.1.10 | `.gitignore` excludes `.env`, `*.pem`, key files and local databases. No `.env` file with values is in the commit. `.env.example`, if present, has **names only**. | [ ] |
| 19.1.11 | `docs/PRD.md` and `docs/design/` are clearly marked as placeholders until Product and Designer hand off finals, or they contain the agreed finals. | [ ] |
| 19.1.12 | A short `TRADEMARK.md` (or a README section) says the name and logo are not licensed with the code. | [ ] |
| 19.1.13 | The GitHub org is `circuitstudioai`. The plan is to invite `abhisheksisodia` as an owner or admin before the repo goes public. The old `your-turn` repo will be archived, not deleted, after the new repo exists. | [ ] |
| 19.1.14 | Abhishek has given an explicit go to create the repo, to push the first commit, and, separately, to make it public. | [ ] |

### 19.2 First code commits

These apply once application code lands. They can be PRs against the new repo. Still no production deploy and no spend without Abhishek's go.

| # | Check | Done? |
| --- | --- | --- |
| 19.2.1 | CI runs a secret scan (for example gitleaks) on every PR. | [ ] |
| 19.2.2 | `.env.example` lists every variable the app reads, with a comment and a safe default, and **no secret values**. A test compares it to the env schema. | [ ] |
| 19.2.3 | The skill directory has no `scripts/`, no install steps, no `curl`, no downloads and no archives. CI fails the build if it finds them. | [ ] |
| 19.2.4 | Lockfile is committed. `pnpm audit` (or the equivalent) runs in CI. | [ ] |
| 19.2.5 | Tests are required to merge. A profile or tenant cannot read another profile or tenant's rows (PR-1, section 7.5). | [ ] |
| 19.2.6 | No production Vercel, Supabase, Gemini or Telegram secrets are stored in GitHub, in chat, or in docs. GitHub Actions uses repository secrets, set by Abhishek, if CI needs them later. | [ ] |
| 19.2.7 | No merge to `main` and no production deploy without Abhishek's explicit go. Preview deploys of a docs or app PR are allowed if they contain no secrets and no family data. | [ ] |
| 19.2.8 | `AI_ENABLED` defaults to a safe value in examples. Demo mode works with no model key. | [ ] |

---

## 20. Costed hosting plan (cap US$100/mo)

**DECIDED (5 Dec 2026, 8:32 AM ET):** the paid hosting cap is **US$100 per month total**, covering hosting, a paid Gemini key and Postgres. I did not buy, sign up or upgrade anything. Prices below were read from official pages on 5 Dec 2026 (ET) and exclude tax (VAT or GST may be added). Prices change; re-read the linked pages before Abhishek signs up.

### 20.1 Recommended configuration

One config, with headroom under $100:

| Piece | Plan | List price | Why this one |
| --- | --- | --- | --- |
| Web host | **Vercel Pro** | **$20/month** platform fee, includes one deploying seat and a **$20 monthly usage credit**. Extra deploying seats are billed separately; keep one seat. | Hobby is personal or non-commercial and may use content for model training ([Terms](https://vercel.com/legal/terms)). Pro is the commercial-OK default that fits Next.js, and it unlocks per-minute cron and Spend Management. Sources: [pricing](https://vercel.com/pricing), [Pro plan](https://vercel.com/docs/plans/pro-plan). |
| Postgres | **Supabase Pro**, used as **plain Postgres** only (no Supabase Auth) | **From $25/month**, including 8 GB disk per project, $10/month of compute credits that cover one Micro instance, 7-day backups, and no inactivity pause. A single database-only Micro project is $25/month before usage beyond the included quotas. | Predictable price, backups, and no pause. Source: [Supabase pricing](https://supabase.com/pricing). |
| Model | **Gemini API paid tier**, model **`gemini-3.1-flash-lite`** | **$0.25 per 1M input tokens** (text / image / video; audio is $0.50) and **$1.50 per 1M output tokens**, including thinking tokens. Paid tier: content is not used to improve Google's products. | Cheap enough for id-picking and a short "why" line. Newer than the deprecated `gemini-2.5-flash` path. Source: [Gemini Developer API pricing](https://ai.google.dev/gemini-api/docs/pricing), checked 5 Dec 2026. Turn thinking down or off so output tokens stay small. Confirm quality with `pnpm eval:models` (Q14). |

**Cheaper or looser alternatives I considered, and why they are not the default:**

- **Neon Launch:** no monthly minimum. Compute is **$0.106 per CU-hour**, storage **$0.35 per GB-month** ([plans](https://neon.com/docs/introduction/plans), [pricing](https://neon.com/pricing)). A 0.25 CU endpoint left always on is about $0.106 × 0.25 × 24 × 30 ≈ **$19/month** before storage. Spending notifications email at 80% and 100% but **do not stop usage**; automatic suspension is "coming soon" ([spending notifications](https://neon.com/docs/introduction/spending-notifications)). Per-project consumption quotas can suspend computes, but they are metric caps, not a dollar cap ([consumption limits](https://neon.com/docs/guides/consumption-limits)). Fine as a later cost-cut if we accept that.
- **Railway:** Hobby is **$5/month** including $5 of usage; Pro is **$20/month** including $20. Hard usage limits can shut down workloads (minimum hard limit $10) ([pricing](https://railway.com/pricing.md), [cost control](https://docs.railway.com/pricing/cost-control)). A good cap story, but it is a worse fit for our Next.js hosted path than Vercel Pro, and we would still need a separate model bill.
- **`gemini-3.5-flash-lite`:** $0.30 / $2.50 per 1M ([pricing](https://ai.google.dev/gemini-api/docs/pricing)). Use only if eval says 3.1 is not good enough. At our volumes the difference is a few dollars (20.2).
- **Vercel Hobby or Gemini unpaid:** not for this company-owned hosted path (sections 9.1 and 9.2).

### 20.2 Usage assumptions and monthly estimate

Assumptions (all stated so they can be challenged):

- **Weekly-active families (WAF):** 100 and 1,000, shown separately. A "family" is one profile that receives a card that week.
- **Model calls:** 2 paid Gemini calls per family per week (one to optionally re-rank a shortlist of 5 ids, one to write the "why it fits" line). Swaps and failures retry at most once, then use the template. Check-in and shrink are deterministic and do not call the model.
- **Tokens per call, thinking off or at the lowest setting:** 1,500 input tokens and 200 output tokens. If thinking is left on, output tokens can jump; that case is shown as a sensitivity, not the base plan.
- **Weeks per month:** 4.3.
- **Vercel:** at this scale, function, cron and bandwidth use stay inside the $20 Pro credit. One deploying seat. No paid add-ons.
- **Postgres:** data for 1,000 families is well under 8 GB (settings, cards, 280-character notes, outbox). No extra disk, egress or MAU charges.
- **No tax, no support add-ons, no extra Vercel seats, no Google Search grounding.**

Base model cost, `gemini-3.1-flash-lite`, thinking off:

- Per family per month: 2 × 4.3 = 8.6 calls → 12,900 input tokens and 1,720 output tokens.
- 100 WAF: 1.29M input × $0.25 + 0.172M output × $1.50 ≈ **$0.32 + $0.26 = $0.58**.
- 1,000 WAF: **about $5.80**.

Sensitivity, thinking on at about 1,000 extra output tokens per call: 100 WAF ≈ $1.90 output + $0.32 input ≈ **$2.22**; 1,000 WAF ≈ **$22**. Still under the cap, but this is why thinking must be off by default and why `AI_DAILY_CALL_CAP` exists.

| Monthly item | 100 WAF | 1,000 WAF |
| --- | --- | --- |
| Vercel Pro platform fee (credit covers usage) | $20 | $20 |
| Supabase Pro (one Micro project) | $25 | $25 |
| Gemini paid, thinking off (estimate above) | ~$1 | ~$6 |
| **Expected total (excl. tax)** | **~$46** | **~$51** |
| Configured worst case (20.3), excl. tax | $70 | $70 |
| Headroom to the $100 cap at expected total | ~$54 | ~$49 |

At 1,000 WAF with thinking left on (~$22 model) the expected total is about **$67**, still under $100. A serious prompt-injection or retry loop is what the hard caps are for.

### 20.3 Spend alerts and hard limits

Set these when the accounts are created, before any production traffic. Caps can lag, so the numbers add up to **$70**, not $100, on purpose.

| Service | Alerts | Hard limit | What happens when it is hit |
| --- | --- | --- | --- |
| **Vercel Pro** | New Pro teams default to a **$200** on-demand budget that **notifies but does not pause** unless you turn on "Pause production deployments" ([Spend Management](https://vercel.com/docs/spend-management), [Pro plan](https://vercel.com/docs/plans/pro-plan)). Change this immediately. | Team budget of **$10** of **on-demand** usage (usage beyond the $20 credit), with **pause production deployments** turned on. Seats and the $20 platform fee are **not** counted in Spend Management. Checks run every few minutes, so spend can go a little past the budget. | Production deployments stop serving traffic until someone resumes them. The Sunday Card site and hosted MCP go down. Self-host and the OSS skill are unaffected. |
| **Gemini API paid** | Use the AI Studio cost dashboard. | Project monthly spend cap of **$15** on the [AI Studio Spend page](https://aistudio.google.com/docs/billing). Caps are experimental and can lag about **10 minutes**; overages in that window are still billed. Long-running batch jobs can also overshoot. A new paid account is typically Tier 1, whose billing-account ceiling is $250, which is too high to rely on; the project cap is the one that matters. Optionally also set a Cloud Billing spend-cap budget on `generativelanguage.googleapis.com` ([Cloud Billing spend caps](https://docs.cloud.google.com/billing/docs/how-to/budgets-spend-caps)). | New paid API calls are blocked (often HTTP 403). In-flight requests can finish and be charged. Our app must then use the **template fallback** and can set `AI_ENABLED=false`. Service resumes at the next billing cycle, or if the cap is lifted. |
| **Supabase Pro** | Watch disk, egress and compute in the dashboard. Included: 8 GB disk, 250 GB egress, one Micro compute. Overage list prices include $0.125/GB disk and $0.09/GB egress ([pricing](https://supabase.com/pricing)). | I did **not** find an organization-level "pause when we hit $X" control. The hard guard is the included quotas plus staying on one Micro project. | If we exceed included quotas, charges continue at the list rates. That is the weak point in this cap story. Keep a calendar reminder to check usage weekly, and keep the project database-only and small. |
| **Our app** | Log `model_usage` counts, no prompt text (PRD US-21). | `AI_DAILY_CALL_CAP` (start at a number that cannot exhaust the $15 Gemini cap even with retries; for example a few thousand calls per day is already far more than 1,000 WAF need). `AI_ENABLED=false` as a kill switch. | New model calls are skipped. Cards are still dealt from the deterministic ranker and the wording template. |

Configured ceiling, if every hard limit is hit in the same month: $20 (Vercel fee) + $10 (Vercel on-demand) + $25 (Supabase) + $15 (Gemini) = **$70**, plus any lag and tax, plus any unexpected Supabase overage. That is the headroom under $100.

### 20.4 What Abhishek would do himself at deploy time

I will not sign up, enter a card, or change a plan. When he is ready, and only then, the steps are:

1. Confirm the section 19 checklist is complete for whatever is being deployed, and that he still wants to spend under the $100 cap.
2. **Vercel.** Create or convert a Circuit Studio AI team to **Pro** ($20/month). Add a payment method. Keep a **single deploying seat**. In Settings → Billing → Spend Management, delete or lower the default $200 budget. Add a **team** budget of **$10** on-demand usage, turn **on** "Pause production deployments", and keep email (and SMS if offered) alerts. Attach the project. Set `NEXT_PUBLIC_SITE_URL` to the production URL.
3. **Supabase.** Create a Pro organization and one project. Do not enable a product we do not need. Copy the Postgres connection string into `DATABASE_URL` only in the Vercel (or host) environment UI, never into chat or git. Confirm backups are on and the project will not be paused.
4. **Google AI Studio / Cloud Billing.** Set up a billing account and link the project (paid tier; prepaid accounts currently need a minimum of $5). Create an API key and store it only as `GEMINI_API_KEY`. Set `MODEL_PROVIDER=gemini` and `MODEL_NAME=gemini-3.1-flash-lite`. On the AI Studio Spend page, set the project monthly spend cap to **$15**. Optionally add a Cloud Billing spend-cap budget on the Gemini API service for the same project.
5. **App caps.** Set `AI_DAILY_CALL_CAP` to the agreed daily number and `AI_ENABLED=true` only when ready. Confirm demo mode still works if the key is missing.
6. **Telegram.** Create the bot in BotFather himself. Set `TELEGRAM_BOT_TOKEN` and the webhook secret (for example `TELEGRAM_WEBHOOK_SECRET`) only in the host environment. Point the webhook at the production URL.
7. **Scheduler and MCP.** Set `CRON_SECRET` and, once Mode B exists, the OAuth issuer settings (`MCP` resource URL and authorization-server env names, to be listed in `.env.example`). Configure Vercel Cron (or the chosen trigger) to call `GET /api/jobs/tick` with `CRON_SECRET`.
8. **Smoke test** on a synthetic profile only. Confirm a card deals with the template if the model is disabled. Confirm no family data and no secrets appear in logs or in the public repo.
9. **Only then** point a public domain at the project, or move `your-turn-three.vercel.app` off Hobby onto this team, if he wants that.

Env var names used above: `NEXT_PUBLIC_SITE_URL`, `DATABASE_URL`, `GEMINI_API_KEY`, `MODEL_PROVIDER`, `MODEL_NAME`, `AI_DAILY_CALL_CAP`, `AI_ENABLED`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_WEBHOOK_SECRET`, `CRON_SECRET`. Never put their values in chat, in issues, or in git.

