# Contributing to Joyslip

Thank you for wanting to help. This document is enough to add a hobby, fix a bug, or open a pull request.

## Setup

1. Fork or branch from the default branch.
2. Copy `.env.example` to `.env` and fill in only what you need, locally. Never commit `.env`.
3. Follow the README "Run it in 5 minutes" path (Docker Compose) or the no-Docker `pnpm` path, once those exist.

Until the first code lands, this repository is docs and license files only.

## Developer Certificate of Origin (DCO)

Every commit must include a sign-off:

```
Signed-off-by: Circuit Studio AI <contact@circuitstudio.ca>
```

Use `git commit -s` so Git adds the trailer for you. Agent and org commits use the org or bot identity above, not a personal name. Human contributors sign off with their own name and email. The sign-off is the [Developer Certificate of Origin](https://developercertificate.org/): you state that you have the right to submit the work under the license that applies to the files you touch (Apache-2.0 for code, image assets and hobby content).

Pull requests without a DCO sign-off on each commit cannot be merged.

## Pull requests and branches

- Work on a branch. Open a pull request. Do not push straight to `main`.
- Do not merge your own PR, and do not merge anything, without the repository owner's explicit go.
- Tests are required once code exists. A change that touches behaviour needs a test.
- Do not add secrets, personal data, or real family information.
- Do not add install scripts, `curl | bash`, or remote code fetch to the skill.

## Adding a hobby

Hobby files live in `content/hobbies/` and are licensed Apache-2.0, the same as the code and assets (see `LICENSE` and `NOTICE`).

1. Copy an existing YAML file (once the library exists) or follow the schema in `docs/PRD.md`.
2. Keep the tone kind. No streaks, scores or guilt.
3. If the hobby uses heat, blades, water or small parts, include a `safety_note` and mark it adult-led when kids are involved.
4. Run the content check (`pnpm content:check` once it exists) and open a PR.

## Code of conduct

See `CODE_OF_CONDUCT.md` when that file is added. Be kind. This is a project about gentle weekly tries, including families.

## Security reports

Do not file a public issue. Email contact@circuitstudio.ca. See `SECURITY.md`.
