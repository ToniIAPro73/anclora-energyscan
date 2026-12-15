# EnergyScan Identity open access — tasks v1

- [x] Reproduce the production `/signup` 404 and verify the normal Identity-enabled sign-in does not expose local signup or local password recovery.
- [x] Add failing tests for the signup route alias and Identity linking authorization parameters.
- [x] Add the EnergyScan `/signup` alias, visible open-signup and clearly separated recovery links, and a forced Identity reauthentication only for explicit linking.
- [x] Verify supported-locale copy, authenticated Identity sign-in/session switching/logout, visual layout, and repository gates. Confirm recovery request acceptance without changing the QA password.
- [x] Record evidence and remaining mailbox/link-cycle validation limits in `docs/VALIDATION_CHECKLIST.md`.
