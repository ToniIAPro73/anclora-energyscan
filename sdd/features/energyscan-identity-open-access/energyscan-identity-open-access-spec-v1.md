# EnergyScan Identity open access — specification v1

## Context

EnergyScan uses open registration. Anyone may create an EnergyScan account directly; account creation does not require Command Center approval. Anclora Identity is an optional sign-in method and existing local accounts can link it explicitly from Settings.

## Requirements

1. The Identity sign-in journey's `/signup` callback must reach EnergyScan's local registration form, which requires email verification.
2. The normal Identity-enabled sign-in screen must expose direct account creation and clearly distinguish EnergyScan password recovery from Anclora Identity password recovery.
3. The normal Identity-enabled sign-in screen must expose the local EnergyScan password sign-in route.
4. Successful local password recovery must confirm the change and return to the local sign-in form.
5. Identity linking from Settings must request fresh Identity authentication (`prompt=login`) so an existing Identity session cannot silently select a different subject.
6. If the OIDC callback loses the local session, a signed five-minute intent created only by the authenticated Settings action must complete that explicit link to the same EnergyScan account; it must not match by email or move a subject already linked elsewhere.
7. Existing user records, Identity links, owned data, roles, permissions, and application behavior remain intact. No schema changes or account cleanup.

## Acceptance

- `/signup` redirects to `/auth?mode=signup` and the page returns the existing local registration form.
- Identity-enabled sign-in shows open-registration, local password sign-in, and both password-recovery choices in all seven supported locales.
- A successful local reset displays localized confirmation and opens the local password sign-in form.
- Only the explicit linking authorization request includes `prompt=login`.
- Linking works when the Identity callback has no local Auth.js session; tampered, expired, and conflicting link intents are refused.
- Identity login, logout, session isolation, and the existing local registration, verification, and recovery implementations remain unchanged.
