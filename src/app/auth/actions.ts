'use server';

import { AuthError } from 'next-auth';
import { redirect } from 'next/navigation';
import { cookies, headers } from 'next/headers';
import { prisma } from '@/lib/prisma';
import { hashPassword, hashToken } from '@/lib/password';
import { auth, signIn, signOut as authSignOut } from '@/auth';
import { getIdentityAuthorizationParams, IDENTITY_LINK_COOKIE, IDENTITY_PROVIDER_ID } from '@/lib/identity';
import { createIdentityLinkIntent } from '@/lib/identity-link-intent';
import { getIdentityLinkState, logIdentityLinkEvent } from '@/lib/identity-link';
import { PREFERENCE_COOKIE_NAMES, toPdfLanguage } from '@/lib/preferences';
import { sendPasswordResetEmail, sendVerificationEmail } from '@/lib/account-email';
import { safeRelativePath, type AuthFormErrorKey } from '@/lib/auth-errors';
import { getDefaultDashboardPathForUser } from '@/lib/auth/roles.server';
import { allowPublicAction } from '@/lib/rate-limit';

type AuthActionState = {
  ok?: boolean;
  error?: AuthFormErrorKey;
};

function value(formData: FormData, key: string) {
  const raw = formData.get(key);
  return typeof raw === 'string' ? raw.trim() : '';
}

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

function authErrorKey(error: unknown): AuthFormErrorKey {
  return error instanceof AuthError && error.type === 'CredentialsSignin' ? 'authErrorCredentialsSignin' : 'authErrorGeneric';
}

async function dashboardPathFor(email: string) {
  const user = await prisma.user.findUnique({ where: { email }, select: { id: true } });
  return user ? getDefaultDashboardPathForUser(user.id) : '/dashboard';
}

export async function signInWithEmail(_: AuthActionState, formData: FormData): Promise<AuthActionState> {
  const email = normalizeEmail(value(formData, 'email'));
  const password = value(formData, 'password');

  try {
    await signIn('credentials', {
      email,
      password,
      redirectTo: safeRelativePath(value(formData, 'next')) ?? await dashboardPathFor(email),
    });
  } catch (error) {
    if ((error as Error & { digest?: string }).digest?.startsWith('NEXT_REDIRECT')) throw error;
    return { error: authErrorKey(error) };
  }

  return { ok: true };
}

export async function signUpWithEmail(_: AuthActionState, formData: FormData): Promise<AuthActionState> {
  const name = value(formData, 'name');
  const email = normalizeEmail(value(formData, 'email'));
  const password = value(formData, 'password');

  if (!email || !password || password.length < 8) return { error: 'authInvalidSignup' };
  if (password !== value(formData, 'confirmPassword')) return { error: 'authPasswordMismatch' };
  // Hidden field only an automated submitter fills in.
  if (value(formData, 'website') || !(await allowPublicAction('signup', headers()))) return { error: 'authRateLimited' };

  try {
    const existing = await prisma.user.findFirst({ where: { email: { equals: email, mode: 'insensitive' } }, select: { id: true } });
    if (existing) return { error: 'authAccountExists' };

    const created = await prisma.user.create({
      data: {
        name: name || email,
        email,
        passwordHash: await hashPassword(password),
      },
    });
    // A delivery failure never blocks registration: the link can be requested again.
    await sendVerificationEmail(created.id, email, mailLanguage()).catch(() => false);

    await signIn('credentials', {
      email,
      password,
      redirectTo: '/dashboard',
    });
  } catch (error) {
    if ((error as Error & { digest?: string }).digest?.startsWith('NEXT_REDIRECT')) throw error;
    return { error: authErrorKey(error) };
  }

  return { ok: true };
}

function mailLanguage() {
  return toPdfLanguage(cookies().get(PREFERENCE_COOKIE_NAMES.language)?.value);
}

export async function requestPasswordReset(_: AuthActionState, formData: FormData): Promise<AuthActionState> {
  // Same answer whether or not the account exists, and when the client is over the limit.
  if (await allowPublicAction('password_reset', headers())) {
    await sendPasswordResetEmail(normalizeEmail(value(formData, 'email')), mailLanguage());
  }
  return { ok: true };
}

export async function resetPassword(_: AuthActionState, formData: FormData): Promise<AuthActionState> {
  const token = value(formData, 'token');
  const password = value(formData, 'password');
  if (!token || password.length < 8) return { error: 'resetInvalid' };

  const resetToken = await prisma.passwordResetToken.findUnique({
    where: { tokenHash: hashToken(token) },
    select: { id: true, userId: true, expires: true, usedAt: true, user: { select: { emailVerified: true } } },
  });

  if (!resetToken || resetToken.usedAt || resetToken.expires.getTime() < Date.now()) {
    return { error: 'resetInvalid' };
  }

  await prisma.$transaction([
    // First proof of the mailbox: drop sign-in methods that were attached without it.
    ...(resetToken.user?.emailVerified ? [] : [prisma.account.deleteMany({ where: { userId: resetToken.userId } })]),
    prisma.user.update({
      where: { id: resetToken.userId },
      // Using the emailed link proves ownership of the address.
      data: { passwordHash: await hashPassword(password), emailVerified: resetToken.user?.emailVerified ?? new Date() },
    }),
    prisma.passwordResetToken.updateMany({
      where: { userId: resetToken.userId, usedAt: null },
      data: { usedAt: new Date() },
    }),
  ]);

  redirect('/auth?reset=success');
}

function identityParams(requireLogin = false) {
  return getIdentityAuthorizationParams(cookies().get(PREFERENCE_COOKIE_NAMES.language)?.value, requireLogin);
}

export async function signInWithProvider(formData: FormData) {
  const provider = value(formData, 'provider');
  if (provider === IDENTITY_PROVIDER_ID) {
    cookies().delete({ name: IDENTITY_LINK_COOKIE, path: '/api/auth' });
    await signIn(IDENTITY_PROVIDER_ID, { redirectTo: '/dashboard' }, identityParams());
    return;
  }
  if (provider !== 'google' && provider !== 'github') redirect('/auth?error=invalid-provider');
  await signIn(provider, { redirectTo: '/dashboard' });
}

/** Explicit linking: only a signed-in user, from Settings, can attach an Identity to their account. */
export async function linkIdentity() {
  const session = await auth();
  if (!session?.user?.id) redirect('/auth?callbackUrl=/settings');
  cookies().set(IDENTITY_LINK_COOKIE, createIdentityLinkIntent(session.user.id), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/api/auth',
    maxAge: 300,
  });
  await signIn(IDENTITY_PROVIDER_ID, { redirectTo: '/settings?identity=linked' }, identityParams(true));
}

export async function unlinkIdentity() {
  const session = await auth();
  if (!session?.user?.id) redirect('/auth?callbackUrl=/settings');
  const { canUnlink } = await getIdentityLinkState(session.user.id);
  if (canUnlink) {
    await prisma.account.deleteMany({ where: { userId: session.user.id, provider: IDENTITY_PROVIDER_ID } });
    await logIdentityLinkEvent('identity_unlinked', session.user.id);
  }
  redirect('/settings');
}

export async function signOut() {
  await authSignOut({ redirectTo: '/' });
}
