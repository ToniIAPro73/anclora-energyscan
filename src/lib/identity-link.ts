import { prisma } from '@/lib/prisma';
import { IDENTITY_PROVIDER_ID } from '@/lib/identity';

export async function getIdentityLinkState(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { passwordHash: true, accounts: { select: { provider: true } } },
  });
  const linked = Boolean(user?.accounts.some((account) => account.provider === IDENTITY_PROVIDER_ID));
  // Unlinking must never leave the account without a way to sign in.
  const canUnlink = linked && Boolean(user?.passwordHash || user?.accounts.some((account) => account.provider !== IDENTITY_PROVIDER_ID));
  return { linked, canUnlink };
}

/**
 * Auth.js can lose its local JWT session during an external Identity redirect. A valid, short-lived
 * link intent was minted only after the local session was checked in Settings, so use it to persist
 * the explicit link before Auth.js resolves the returning provider account.
 */
export async function attachIdentityForLinkIntent(subject: string, userId: string) {
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { id: true } });
  if (!user) return false;

  const where = { provider_providerAccountId: { provider: IDENTITY_PROVIDER_ID, providerAccountId: subject } };
  const existing = await prisma.account.findUnique({ where, select: { userId: true } });
  if (existing) return existing.userId === userId;

  try {
    await prisma.account.create({
      data: { userId, provider: IDENTITY_PROVIDER_ID, providerAccountId: subject, type: 'oidc' },
    });
  } catch (error) {
    if ((error as { code?: string })?.code !== 'P2002') throw error;
    const raced = await prisma.account.findUnique({ where, select: { userId: true } });
    return raced?.userId === userId;
  }

  await logIdentityLinkEvent('identity_linked', userId);
  return true;
}

export async function logIdentityLinkEvent(event: 'identity_linked' | 'identity_unlinked', userId: string) {
  await prisma.analyticsEventLog.create({ data: { event, userId, source: IDENTITY_PROVIDER_ID } }).catch(() => undefined);
}
