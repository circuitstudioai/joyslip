# Joyslip

One small, joyful thing to try this week.

Joyslip is an open-source, no-guilt weekly hobby buddy. Each week it deals one small hobby try, fitted to your time, budget and household. After the try it checks in kindly. If you skip, it shrinks the step. Skip any week. Nothing to make up. There are no scores or guilt.

The working title was Your Turn. The public repository is [`circuitstudioai/joyslip`](https://github.com/circuitstudioai/joyslip).

This repository is the public home for the project. The first commit is documentation and licenses. Application code will follow.

## License

- The project — source code, image and design assets, and hobby content text when it lands under `content/` — is [Apache License 2.0](LICENSE). Copyright © 2026 Circuit Studio AI Inc. See [NOTICE](NOTICE).
- Some illustrations (hero, onboarding and empty states) are AI-generated Higgsfield Outputs. NOTICE and [docs/design/ASSETS-LICENSE.md](docs/design/ASSETS-LICENSE.md) record the terms-required limits on those files. Do not strip embedded `hf-job-id` or C2PA marks. Disclose that they are AI-generated where the law requires it. Do not present them as human-made, and do not use them to train machine-learning models.
- The name Joyslip and the logo are not licensed with the code. You may fork the software; you may not use the name or logo to imply you are this project. See [TRADEMARK.md](TRADEMARK.md).

## Run it

Setup instructions will land with the first code commits. The intended path is:

- **Self-host:** `docker compose up`, or a local Node install with SQLite. No model key is required for demo mode.
- **As a skill:** install the `joyslip` skill plus its MCP server on OpenClaw, Hermes Agent or nanobot. The skill has no scripts. Review `SKILL.md` before you install anything.
- **Hosted / no-install:** a later path, with Telegram pairing. Billing, if any, will be on our site, not inside ChatGPT or Claude.

## Docs

- [Product requirements](docs/PRD.md)
- [Architecture](docs/architecture.md)
- [Design handoff](docs/design/)
