# ADR 0014: Anonymous-first authentication

The PRD requires a first card without an account. Hosted profiles still need server-verified identities.
Use Convex Auth v1-latest, pinned to 0.0.99, with its public Anonymous provider.
The current v2 package marks anonymous authentication internal and not ready for public use.
Convex documents ongoing v1 security updates: https://docs.convex.dev/auth/convex-auth.
Do not import v2's private anonymous component.

No email provider or model key is needed for this flow.
Auth user identifiers, not session identifiers, own profiles. Session renewal must not orphan data.
Anonymous browser credentials do not provide account recovery. Explain that limitation before users save data.
Telegram pairing is the planned cross-device path. Account linking is later scope.

Hosted acceptance must prove sign-in, refresh, logout and cross-profile isolation against a real deployment.
Mock runtime tests are not that proof.
