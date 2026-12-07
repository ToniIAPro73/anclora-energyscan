/** Client-safe rules about when an e-mail address counts as proven. */

type SessionLike = { user?: { email?: string | null; emailConfirmed?: boolean } | null } | null | undefined;

/** The only address that may grant privileges or claim records. Null until the owner proved it. */
export function confirmedEmail(session: SessionLike): string | null {
  return session?.user?.emailConfirmed && session.user.email ? session.user.email.toLowerCase() : null;
}

/** Google and Anclora Identity state `email_verified`; that proves the account only for the same address. */
export function providerProvesEmail(provider: string, profile: unknown, accountEmail?: string | null): boolean {
  if (provider !== 'google' && provider !== 'anclora-identity') return false;
  const claims = profile as { email?: unknown; email_verified?: unknown } | null | undefined;
  return claims?.email_verified === true
    && typeof claims.email === 'string'
    && claims.email.toLowerCase() === accountEmail?.toLowerCase();
}

/**
 * Auth.js would silently attach any new provider to whoever is signed in. For a provider not yet linked this returns
 * where to send the person, or null to continue: only a provider proving the same address, or Identity from a
 * verified account (which additionally demands the explicit linking intent), may go on.
 */
export function blockedNewSignInMethod(provider: string, profile: unknown, session: SessionLike): string | null {
  if (!session?.user || providerProvesEmail(provider, profile, session.user.email)) return null;
  if (!session.user.emailConfirmed) return '/auth/verify-email';
  return provider === 'anclora-identity' ? null : '/auth?error=AccessDenied';
}
