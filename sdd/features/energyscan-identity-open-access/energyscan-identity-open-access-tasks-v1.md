# EnergyScan Identity open access — tasks v1

- [x] Reproduce the production `/signup` 404 and verify the normal Identity-enabled sign-in does not expose local signup or local password recovery.
- [x] Add failing tests for the signup route alias and Identity linking authorization parameters.
- [x] Add the EnergyScan `/signup` alias, visible open-signup and clearly separated recovery links, and a forced Identity reauthentication only for explicit linking.
- [x] Recheck production and find the missing local password sign-in path and missing post-reset confirmation.
- [x] Expose local password sign-in and make reset completion return to that form with a localized status.
- [x] Verify supported-locale copy, Identity session switching/logout, local recovery success state, visual layout, and repository gates.
- [x] Complete production signup, mailbox verification, local recovery, and local password access with a persistent QA identity.
- [ ] Complete Identity link/unlink using a dedicated EnergyScan QA Identity that is not already linked; preserve existing QA and owner links.
- [x] Record production/local evidence and personal acceptance status in `docs/VALIDATION_CHECKLIST.md`.
