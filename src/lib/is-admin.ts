/**
 * Administration is granted explicitly to specific accounts, never to an e-mail address.
 * Callers must also require a verified address (see the session callbacks).
 */
export function isAdmin(userId?: string | null): boolean {
  const granted = (process.env.ADMIN_USER_IDS || '').split(',').map((item) => item.trim()).filter(Boolean);
  return Boolean(userId && granted.includes(userId));
}
