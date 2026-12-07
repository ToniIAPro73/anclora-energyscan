import { createHash } from 'crypto';
import { prisma } from '@/lib/prisma';

/**
 * Sessions are JWTs, so each one carries a stamp of the credential it was issued under. A password reset
 * changes the stamp and every earlier session stops being accepted. Node runtime only.
 */
export async function getCredentialStamp(userId: string): Promise<string | null> {
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { passwordHash: true } });
  return user ? createHash('sha256').update(user.passwordHash ?? '').digest('hex').slice(0, 16) : null;
}

export async function isSessionCurrent(token: { sub?: string; stamp?: unknown }): Promise<boolean> {
  if (!token.sub || typeof token.stamp !== 'string') return false;
  return token.stamp === (await getCredentialStamp(token.sub));
}
