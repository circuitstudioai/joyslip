# Latest implementation receipt

See [2026-12-12 invite-only beta receipt](INVITE-BETA-2026-12-12.md) for the current account, access and settings changes. The results below are historical, not a substitute for current-head acceptance.

# Local beta validation receipt

Checked 2026-12-06 UTC. These results do not establish hosted availability.

| Check | Result |
| --- | --- |
| Strict TypeScript + generated content freshness | Pass |
| Core / SQLite / MCP / grammY tests | 32 passed |
| Convex runtime, identity, pairing, webhook retry and delivery tests | 12 passed |
| Real local Convex anonymous sign-in, refresh, owner isolation, deletion | Pass |
| Production Next.js build | Pass |
| Real local backend browser acceptance: phone and desktop | 8 passed; zero skips |
| Automated accessibility: landing and card | Pass, within the browser cases |
| Dependency audit | 0 vulnerabilities |
| Instructions-only skill boundary | Pass |
| Gitleaks publication-file scan | Pass; ignored env/build/trace files excluded |
| GitHub CI | Pending publication; local checks are not CI |
| Docker build/runtime | Unverified: local Docker socket denied access |
| Live Telegram provider and scheduled delivery | Pending dedicated bot |
| Hosted Convex / web acceptance | Not deployed |
| Clean OpenClaw / Hermes / nanobot skill install | Unverified |

The local backend is real, but not the owner's hosted Convex account.
Earlier browser runs exposed deletion/reconnection issues; fixes are included.
One run overlapped local backend compilation and hit a one-second local Auth timeout.
The sequential run completed all eight cases. Do not run deploy/build writers during acceptance.

The 30 hobby entries and ten four-week series remain draft for the named safety reviewer.
See READINESS.md and REVIEW-CHECKLIST.md for release blockers.
