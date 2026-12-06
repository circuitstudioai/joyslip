# Joyslip

One small, joyful thing to try this week.

Joyslip is an open-source, no-guilt weekly hobby buddy. Each week it deals one small hobby try, fitted to your time, budget and household. After the try it checks in kindly. If you skip, it shrinks the step. Skip any week. Nothing to make up. There are no scores or guilt.

The working title was Your Turn. The public repository is [`circuitstudioai/joyslip`](https://github.com/circuitstudioai/joyslip).

This repository is the public home for the project. The implementation branch includes the shared core, web app, Telegram adapter and MCP skill. Hosted beta acceptance is not complete.

## License

- The project — source code, image and design assets, and hobby content text when it lands under `content/` — is [Apache License 2.0](LICENSE). Copyright © 2026 Circuit Studio AI Inc. See [NOTICE](NOTICE).
- Some illustrations (hero, onboarding and empty states) are AI-generated Higgsfield Outputs. NOTICE and [docs/design/ASSETS-LICENSE.md](docs/design/ASSETS-LICENSE.md) record the terms-required limits on those files. Do not strip embedded `hf-job-id` or C2PA marks. Disclose that they are AI-generated where the law requires it. Do not present them as human-made, and do not use them to train machine-learning models.
- The name Joyslip and the logo are not licensed with the code. You may fork the software; you may not use the name or logo to imply you are this project. See [TRADEMARK.md](TRADEMARK.md).

## Run it

Local setup commands are below. Hosted release acceptance is still pending. The product paths are:

- **Hosted web app (main product, planned for v0.1):** a free web app with no account, built on Convex. The goal is a first card in about two minutes.
- **Hosted Telegram weekly buddy (main product, planned for v0.1):** one card a week in Telegram. It is planned as a paid tier on our own site. The price and scope are not decided yet.
- **Self-host:** `docker compose up`, or a local Node install with SQLite. No model key is required for demo mode.
- **As a skill:** install the `joyslip` skill plus its MCP server on OpenClaw, Hermes Agent or nanobot. The skill has no scripts. Review `SKILL.md` before you install anything.
- **Claude and ChatGPT:** a later path through a remote MCP server. Billing is only on our own site, never inside ChatGPT or Claude.

## Docs

- [Product requirements](docs/PRD.md)
- [Architecture](docs/architecture.md)
- [Design handoff](docs/design/)

## Local development build

This implementation is in progress. It has not been released or deployed for beta users.
Use fictional details until the release gates in [beta readiness](docs/beta/READINESS.md) are closed.

Requirements: Node 22.13 or newer, npm.

```bash
npm ci --ignore-scripts
npm run check
npm run cli -- get_card
npm run mcp
```

The CLI and MCP server use the same SQLite store, under `~/.joyslip` by default.
Set `JOYSLIP_HOME` to keep fictional fixtures separate from personal profiles.

### Web

```bash
npm run dev
```

With no backend URL configured, the web app is a clearly labelled, memory-only preview.
It does not persist notes or onboarding answers after the tab closes.
For a Convex backend, set `NEXT_PUBLIC_CONVEX_URL` in `apps/web/.env.local`.
Never put a deploy key or private key in a `NEXT_PUBLIC_` variable.

### Self-host Telegram bot

Set `TELEGRAM_BOT_TOKEN` through private environment configuration, then run:

```bash
npm run start --workspace @joyslip/bot
```

The bot accepts private chats only. It asks consent before onboarding or scheduled messages.
`/stop` disables messages immediately. `/delete` needs confirmation.

### Validation

```bash
npm run build --workspace @joyslip/web
npm run test:browser
```

Browser tests use the production build, not the development server.
Real local backend tests use `scripts/test-local-backend.mjs` with a running local Convex server.
Set `JOYSLIP_TEST_CLOUD=1` for the browser isolation suite against that backend.
Do not count skipped cloud tests as passed.
