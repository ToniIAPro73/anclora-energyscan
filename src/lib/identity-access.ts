import { prisma } from '@/lib/prisma';
import { IDENTITY_PROVIDER_ID } from '@/lib/identity';

type IdentitySignIn = {
  subject: string;
  email: unknown;
  emailVerified: unknown;
  currentUserId?: string | null;
  linkIntentUserId?: string | null;
};

/**
 * Decides whether an Anclora Identity sign-in may proceed. Returns true, or the /auth error URL.
 * Invariants: verified e-mail only; an existing account is never linked by e-mail match; a signed-in
 * user is linked only after explicitly asking for it from Settings.
 */
export async function authorizeIdentitySignIn(input: IdentitySignIn): Promise<true | string> {
  if (input.emailVerified !== true || typeof input.email !== 'string' || !input.email) {
    return '/auth?error=IdentityEmailNotVerified';
  }

  const linked = await prisma.account.findUnique({
    where: { provider_providerAccountId: { provider: IDENTITY_PROVIDER_ID, providerAccountId: input.subject } },
    select: { userId: true },
  });
  // A normal Identity login can use an existing link. A link intent may never move that subject
  // from another EnergyScan account.
  if (linked) return !input.linkIntentUserId || linked.userId === input.linkIntentUserId ? true : '/auth?error=OAuthAccountNotLinked';

  if (input.currentUserId) {
    return input.linkIntentUserId === input.currentUserId ? true : '/auth?error=IdentityLinkRequired';
  }

  // This ID is supplied only after validating the signed, short-lived token issued by the
  // authenticated Settings action. It preserves explicit linking when the OIDC callback loses
  // the local Auth.js session cookie.
  if (input.linkIntentUserId) {
    const target = await prisma.user.findUnique({ where: { id: input.linkIntentUserId }, select: { id: true } });
    if (target) return true;
  }

  // Case-insensitive on purpose: older OAuth accounts may have stored mixed-case addresses.
  const existing = await prisma.user.findFirst({
    where: { email: { equals: input.email, mode: 'insensitive' } },
    select: { id: true },
  });
  return existing ? '/auth?error=OAuthAccountNotLinked' : true;
}
