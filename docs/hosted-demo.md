# Hosted web beta runbook

Web and Telegram have independent acceptance tracks. A missing bot does not block web setup. Billing remains deferred.

## Local demo

Use Node 22.13+ and npm. Run `npm ci --ignore-scripts`, then `npm run dev` from the repository root. Open `http://localhost:4210/demo`.
The demo uses browser memory only; reloading resets the hobby state. No model, email or backend key is needed.
Do not use the demo as evidence of account persistence.

## Vercel project

- Project `joyslip`, team `circuitstudioais-projects`, Next.js root `apps/web`.
- Node 24; install `npm ci --ignore-scripts`; build `npm run build --workspace @joyslip/web`.
- The app declares `@joyslip/core`, and core declares `zod`. A web-only workspace install must build without relying on root-only dependency hoisting. CI checks this separately.
- Production/Preview variable: `NEXT_PUBLIC_CONVEX_URL=https://mild-lark-361.convex.cloud`.
- Canonical domain assigned by Vercel: `https://joyslip.vercel.app`.
- Existing plan retained; no billing change. Owner selected Vercel on 2026-12-13. The previous Hobby/commercial-use caveat was disclosed; this runbook does not certify plan eligibility.
- Deployment protection remains enabled during candidate acceptance. A Vercel login gate is not Joyslip's invitation gate. Do not tell testers a protected candidate is publicly accessible.
- Git source and ready-state must be verified for each deployment. An assigned domain or queued build is not a working app.

## Convex production

Project `circuit-ai/joyslip`; explicit selector `circuit-ai:joyslip:production`; deployment `mild-lark-361`, US East.
Configured names: `JWT_PRIVATE_KEY`, `JWKS`, `SENDER_EMAIL`, `SITE_URL`.
`SITE_URL` is the exact canonical origin `https://joyslip.vercel.app`; sender is plain `joyslip@mail.circuitstudio.ca`.
Missing credential at this checkpoint: `RESEND_API_KEY`. Configure a Joyslip-specific sending-only/domain-restricted key directly in this Convex environment. Never put it in Vercel frontend variables or source control.
The public DNS records exist; Resend-account verification and live delivery are separate checks.

## Candidate checks without email or real users

```bash
npm run check
npm run build --workspace @joyslip/web
npm run test:browser
JOYSLIP_TEST_URL=https://EXACT-DEPLOYMENT-HOST npm run test:hosted
```

Hosted tests exercise sign-in entry, accessibility, demo onboarding/card/rest/shelf/reset, no backend traffic or saved product data in demo, security headers and PWA assets. They create no beta grants and send no email.
For protected candidates, use an operator-authorized browser session via `JOYSLIP_TEST_STORAGE_STATE=/private/path/state.json`. Keep this file private and outside the repository. Hosted tests disable traces to avoid retaining access cookies. Never print bypass tokens or publish browser state.
Local fixture-code tests refuse hosted backends. Do not bypass real email acceptance with synthetic production login codes.

## Required live acceptance before inviting beta users

1. Owner hobby-safety and hosted-data approval was recorded on 2026-12-13 (message 8178) in [the review packet](beta/REVIEW-CHECKLIST.md). No additional form is needed.
2. Operator confirms Resend domain verification and configures the missing Joyslip key.
3. Owner supplies controlled tester inboxes privately, with explicit invitation expiry. Operator creates internal grants; no public self-invitation API exists.
4. Tester requests a link from the deployed app and confirms inbox delivery. Complete the callback in the requesting browser, preserving browser-bound state and keeping the one-time link private.
5. Verify invited onboarding, reload/persistence, second-browser recovery, account isolation, sign-out, revocation with export still available, and deletion including auth/grant records.
6. Record the exact deployment SHA, URL, findings and usage/budget observations. Close deployment protection only when the release gates are satisfied; verify access from a signed-out browser.
7. Hand the beta URL and invitation instructions to the owner. No announcement or automated invitation broadcast is part of this runbook.

Telegram pairing and scheduled delivery, clean skill-host installs, and paid launch remain separate tracks. No payment integration is enabled.
