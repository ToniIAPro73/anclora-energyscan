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

export async function logIdentityLinkEvent(event: 'identity_linked' | 'identity_unlinked', userId: string) {
  await prisma.analyticsEventLog.create({ data: { event, userId, source: IDENTITY_PROVIDER_ID } }).catch(() => undefined);
}
