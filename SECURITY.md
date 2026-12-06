# Security policy

## Reporting a vulnerability

Please report security issues privately to **contact@circuitstudio.ca**.

Do not open a public GitHub issue for a vulnerability, and do not send secrets, personal data, or exploit details to a public channel.

We will acknowledge a report as soon as we can and will let you know how we plan to handle it.

## Supported versions

Until a stable `v0.1.0` is tagged, security fixes land on the default branch of this repository.

## What this project is designed not to do

- The skill ships no install scripts and does not fetch or run remote code.
- The MCP server exposes a small, fixed tool set. It has no shell access and no arbitrary file access.
- Memory stores only what a user explicitly saves, plus operational records (cards, check-ins, settings). Chat transcripts are not stored.
- Hosted deployments must use a paid model tier for family data. Prompts and responses are not logged.
- Secrets live in environment variables. Never put values in git, in issues, or in chat.

## Environment variables

`.env.example` lists variable **names** only. If you think a secret has been committed, email contact@circuitstudio.ca immediately.
