import { prisma } from '@/lib/prisma';
import { isAdmin } from '@/lib/is-admin';
import { getDefaultDashboardPath, type AppUserRole } from './roles';

/** Landing role of an account. Privileges apply only once its address is verified. */
export async function getUserRole(userId?: string | null): Promise<AppUserRole> {
  if (!userId) return 'anonymous';
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { email: true, emailVerified: true } });
  if (!user) return 'anonymous';
  if (!user.emailVerified || !user.email) return 'user';
  if (isAdmin(userId)) return 'admin';

  const [provider, professional] = await Promise.all([
    prisma.providerAccount.findUnique({ where: { userId }, select: { id: true } }),
    prisma.professionalAccessRequest.findFirst({
      where: { email: user.email.toLowerCase(), status: 'APPROVED' },
      select: { id: true },
    }),
  ]);

  if (provider) return 'provider';
  if (professional) return 'professional';
  return 'user';
}

export async function getDefaultDashboardPathForUser(userId?: string | null): Promise<string> {
  return getDefaultDashboardPath(await getUserRole(userId));
}
