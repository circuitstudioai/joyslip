# Instructions for OpenClaw and other coding agents

You are building Joyslip for Circuit Studio AI. Read the docs before you write code. Follow these rules on every turn.

## Where the truth lives

Build from, in this order:

1. `docs/PRD.md` — product requirements (Product-owned, v1.4). The primary goal is the fastest revenue from non-developer parents. Build order: core, hosted web, Telegram, skill.
2. `docs/architecture.md` — architecture, stack, repo and license (Circuit Dev).
3. `docs/design/` — visual design and tokens (Designer-owned; may start as a placeholder).

If those files disagree, stop and ask. Do not invent a third product.

One known exception: `docs/architecture.md` still describes Postgres and Supabase for hosted use. PRD v1.4 (D29, D30) replaces them with Convex. On the hosted store, the PRD wins until Circuit Dev updates the architecture doc.

## Stack (summary)

- Shared TypeScript `core`. No agent framework. The model only returns ids from our hobby library and writes short wording, with a template fallback.
- One MCP server package, two modes: self-host (stdio or local HTTP, no OAuth or a simple token, SQLite) and hosted (Convex backend, multi-tenant). The remote Streamable HTTP server with OAuth 2.1 comes later. Postgres is not used.
- Telegram reference bot (grammY). Telegram first. WhatsApp later, not now.
- Next.js is the hosted web app, on top of Convex. It holds no product logic.
- Licenses: Apache-2.0 for code, image assets and hobby content (copyright Circuit Studio AI Inc.). DCO sign-off on every commit.

Details and decisions are in `docs/architecture.md`. Do not silently replace that stack.

## Branch and PR rules

- Work on a branch. Open a pull request. Keep commits small and reviewable.
- Sign off every commit (`git commit -s`, DCO).
- **No merges to `main` without the owner's explicit go in chat.** The owner is Abhishek Sisodia. An earlier go on a different PR does not carry over.
- **No production deploys** and **no paid upgrades or spend** without the owner's explicit go. Preview deploys of a PR are allowed if they contain no secrets and no family data.
- The paid hosting cap, when spend is approved, is US$100/month. You do not buy, sign up, or upgrade anything.

## Secrets and data

- Never ask for secrets in chat. Name environment variables only. See `.env.example`.
- Never commit `.env`, keys, tokens, or connection strings.
- Never touch BIL, Billyard or Maple real data. Never put those names in fixtures.
- Do not store chat transcripts. Memory is explicit-save only.

## Tests and quality

- Tests are required. A behaviour change without a test is not done.
- Prove that one profile or tenant cannot read another's rows.
- The skill must not contain `scripts/`, install steps, `curl`, downloads or archives.
- Stay inside the MCP tool list in `docs/architecture.md`. Do not add a shell tool.

## What you must never do without an explicit go

- Merge a pull request.
- Push a `v*` tag or a release.
- Make this repository public, or change org settings.
- Submit a listing to the Claude directory or to ChatGPT.
- Spend money, attach a card, or change a hosting plan.
- Send announcements, emails or posts.

If you are unsure, write the change as a draft PR and stop.
