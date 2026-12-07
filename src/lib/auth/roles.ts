import type { Session } from 'next-auth';

export type AppUserRole = 'admin' | 'provider' | 'professional' | 'user' | 'anonymous';

/** Admin comes only from the server-issued session, which requires a verified address. */
export function isAdminUser(user?: { isAdmin?: boolean | null } | null): boolean {
  return Boolean(user?.isAdmin);
}

export function getDefaultDashboardPath(role: AppUserRole): string {
  switch (role) {
    case 'admin':
      return '/admin';
    case 'provider':
      return '/provider/dashboard';
    case 'professional':
      return '/profesional/dashboard';
    case 'anonymous':
      return '/auth';
    default:
      return '/dashboard';
  }
}

export function getDefaultDashboardPathForSession(session?: Session | null): string {
  if (!session?.user) return getDefaultDashboardPath('anonymous');
  if (isAdminUser(session.user)) return getDefaultDashboardPath('admin');
  return getDefaultDashboardPath('user');
}
