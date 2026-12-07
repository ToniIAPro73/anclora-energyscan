import { prisma } from '@/lib/prisma';
import { createPasswordResetToken, hashToken } from '@/lib/password';
import { getAppUrl, sendAccountLinkEmail } from '@/lib/email';
import { providerProvesEmail } from '@/lib/auth/email-proof';
import { accountCopy } from '@/lib/account-copy';
import type { PdfLanguage } from '@/lib/preferences';

const VERIFY_TTL_MS = 24 * 60 * 60 * 1000;
const RESET_TTL_MS = 60 * 60 * 1000;
const RESEND_COOLDOWN_MS = 60 * 1000;

const verifyIdentifier = (userId: string, email: string) => `verify:${userId}:${email.toLowerCase()}`;
const tooSoon = (expires: Date | undefined, ttl: number) => Boolean(expires && expires.getTime() > Date.now() + ttl - RESEND_COOLDOWN_MS);

/** Sends a single-use confirmation link. Returns false only when the provider could not send it. */
export async function sendVerificationEmail(userId: string, email: string, language: PdfLanguage): Promise<boolean> {
  const identifier = verifyIdentifier(userId, email);
  const pending = await prisma.verificationToken.findFirst({ where: { identifier }, orderBy: { expires: 'desc' } });
  if (tooSoon(pending?.expires, VERIFY_TTL_MS)) return true;

  const token = createPasswordResetToken();
  await prisma.verificationToken.deleteMany({ where: { identifier } });
  await prisma.verificationToken.create({ data: { identifier, token: hashToken(token), expires: new Date(Date.now() + VERIFY_TTL_MS) } });

  const result = await sendAccountLinkEmail('email_verification', email, accountCopy[language].verifyMail, `${getAppUrl()}/auth/verify-email?token=${encodeURIComponent(token)}`);
  if (!result.ok) await prisma.verificationToken.deleteMany({ where: { identifier } });
  return result.ok;
}

/**
 * Confirms the address of the signed-in account. Requiring that session means the person who receives
 * the message cannot validate an account somebody else created with their address.
 */
export async function confirmEmail(userId: string, email: string, token: string): Promise<boolean> {
  const identifier = verifyIdentifier(userId, email);
  const { count } = await prisma.verificationToken.deleteMany({ where: { identifier, token: hashToken(token), expires: { gt: new Date() } } });
  if (count !== 1) return false;
  await prisma.user.update({ where: { id: userId }, data: { emailVerified: new Date() } });
  return true;
}

export async function sendPasswordResetEmail(email: string, language: PdfLanguage): Promise<void> {
  const user = await prisma.user.findFirst({ where: { email: { equals: email, mode: 'insensitive' } }, select: { id: true, email: true } });
  if (!user?.email) return;
  const pending = await prisma.passwordResetToken.findFirst({ where: { userId: user.id, usedAt: null }, orderBy: { expires: 'desc' } });
  if (tooSoon(pending?.expires, RESET_TTL_MS)) return;

  const token = createPasswordResetToken();
  const record = await prisma.passwordResetToken.create({
    data: { userId: user.id, tokenHash: hashToken(token), expires: new Date(Date.now() + RESET_TTL_MS) },
  });
  const result = await sendAccountLinkEmail('password_reset', user.email, accountCopy[language].resetMail, `${getAppUrl()}/auth/reset-password?token=${encodeURIComponent(token)}`);
  // An undelivered link must not block the next attempt.
  if (!result.ok) await prisma.passwordResetToken.update({ where: { id: record.id }, data: { usedAt: new Date() } });
}

/** Evaluated once, at sign-in: whether this account's address is proven. */
export async function resolveEmailConfirmed(userId: string, provider: string, profile: unknown): Promise<boolean> {
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { email: true, emailVerified: true } });
  if (!user) return false;
  if (user.emailVerified) return true;
  if (!providerProvesEmail(provider, profile, user.email)) return false;
  await prisma.user.update({ where: { id: userId }, data: { emailVerified: new Date() } });
  return true;
}
