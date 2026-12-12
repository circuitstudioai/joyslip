# Joyslip production candidate — 2026-12-12

This is an operator handover, not a release announcement. No public beta URL or release tag exists yet.

## Deployed

- Source: merge commit `2b24114bc195f9660418d8ac5a147689832f16cc`, PR #2.
- Project: `circuit-ai/joyslip`; production selector `circuit-ai:joyslip:production`.
- Deployment: `mild-lark-361`, US East (N. Virginia), existing plan.
- Backend: `https://mild-lark-361.convex.cloud`.
- HTTP actions: `https://mild-lark-361.convex.site`.
- Configured: `JWT_PRIVATE_KEY`, `JWKS`, `SENDER_EMAIL` (plain `joyslip@mail.circuitstudio.ca`).
- Missing: `RESEND_API_KEY`, exact `SITE_URL`, Telegram credentials. Secret values are never recorded here.

## Hosted smoke evidence

Passed: health; unsigned webhook denied; one authentication public key exposed; signed-out profile read denied; uninvited identity has no profile; uninvited product writes and Telegram pairing denied; signed-in export available.
Synthetic authentication cleanup passed. Invitation table is empty. No email was sent by these checks.

## Resume sequence

1. Owner resolves frontend hosting under the existing-plan constraint. Current accessible Vercel team is Hobby. Vercel terms §4 reserve Hobby for personal/noncommercial use: https://vercel.com/legal/terms.
2. Owner records hobby-safety and hosted-data review outcomes in the review packet. Naming a reviewer alone is not completion.
3. Operator configures the Joyslip sending-only, domain-restricted key directly in production Convex, never a `NEXT_PUBLIC_*` variable or frontend bundle.
4. Operator deploys the reviewed frontend with `NEXT_PUBLIC_CONVEX_URL` and sets Convex `SITE_URL` to that exact origin. No placeholder callback origin.
5. Owner supplies controlled tester inboxes privately and explicit invitation expiries. Operator runs internal `accounts:grant` using trusted Convex tooling. Public callers cannot create grants.
6. Operator verifies real delivery and browser sign-in/recovery, refresh, logout, cross-account isolation, revocation with export/deletion, and offline auth-link cache bypass.
7. Owner supplies bot username and configures its token privately. Operator verifies webhook authentication, pairing, consent, `/stop`, quiet hours and scheduled delivery.
8. Operator records skill-install and HG-5 checks; reports remaining limitations before handing out the beta URL.

Do not copy Nestling's credentials, upgrade plans, invent user invitation expiries or report a completed release while these gates are open.
