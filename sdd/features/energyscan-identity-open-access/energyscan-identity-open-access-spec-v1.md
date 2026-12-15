# EnergyScan Identity open access — specification v1

## Context

EnergyScan uses open registration. Anyone may create an EnergyScan account directly; account creation does not require Command Center approval. Anclora Identity is an optional sign-in method and existing local accounts can link it explicitly from Settings.

## Requirements

1. The Identity sign-in journey's `/signup` callback must reach EnergyScan's local registration form, which requires email verification.
2. The normal Identity-enabled sign-in screen must expose direct account creation and clearly distinguish EnergyScan password recovery from Anclora Identity password recovery.
3. Identity linking from Settings must request fresh Identity authentication (`prompt=login`) so an existing Identity session cannot silently select a different subject.
4. Existing user records, Identity links, owned data, roles, permissions, and application behavior remain intact. No database changes or account cleanup.

## Acceptance

- `/signup` redirects to `/auth?mode=signup` and the page returns the existing local registration form.
- Identity-enabled sign-in shows working open-registration and both password-recovery choices in all seven supported locales.
- Only the explicit linking authorization request includes `prompt=login`.
- Identity login, logout, session isolation, and the existing local registration, verification, and recovery implementations remain unchanged.
