# Changelog

## 0.5.1

- Connect the pricing socket when the provider mounts. React StrictMode can replay effects without leaving an orphan socket or losing live updates.

## 0.5.0

- Authenticate `/pricings` like `/contracts` for SPACE 2.0. Upgrade before the server.
- Support `pricing_activated` and its deprecated alias `pricing_actived` as one notification per activation. New SPHERE versions also emit `pricing_created`.
- Skip all SPACE connections in token-only mode.

## 0.4.0 - 2026-11-04

- Integrate the subscription-change API, contract event notifications and subscription token types.
- Read multiorganization token claims without interpreting the subject as a user ID.
- Deduplicate events and expose reconnection resynchronization.
- Verify ES256 tokens with SPACE's public JWKS and typed errors.
- Expose subscription hooks and preserve base64url/UTF-8 token claims.
- Keep token verification in the optional `/verify` entry point.
