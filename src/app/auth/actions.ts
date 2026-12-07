'use server';

import { AuthError } from 'next-auth';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { prisma } from '@/lib/prisma';
import { createPasswordResetToken, hashPassword, hashToken } from '@/lib/password';
import { auth, signIn, signOut as authSignOut } from '@/auth';
import { IDENTITY_LINK_COOKIE, IDENTITY_PROVIDER_ID, toIdentityLocale } from '@/lib/identity';
import { getIdentityLinkState, logIdentityLinkEvent } from '@/lib/identity-link';
import { PREFERENCE_COOKIE_NAMES } from '@/lib/preferences';
import type { AuthFormErrorKey } from '@/lib/auth-errors';
import { getDefaultDashboardPathForEmail } from '@/lib/auth/roles.server';

type AuthActionState = {
  ok?: boolean;
  error?: AuthFormErrorKey;
  resetUrl?: string;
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

export async function signInWithEmail(_: AuthActionState, formData: FormData): Promise<AuthActionState> {
  const email = normalizeEmail(value(formData, 'email'));
  const password = value(formData, 'password');

  try {
    await signIn('credentials', {
      email,
      password,
      redirectTo: await getDefaultDashboardPathForEmail(email),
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

  try {
    const existing = await prisma.user.findFirst({ where: { email: { equals: email, mode: 'insensitive' } }, select: { id: true } });
    if (existing) return { error: 'authAccountExists' };

    await prisma.user.create({
      data: {
        name: name || email,
        email,
        passwordHash: await hashPassword(password),
      },
    });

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

export async function requestPasswordReset(_: AuthActionState, formData: FormData): Promise<AuthActionState> {
  const email = normalizeEmail(value(formData, 'email'));
  const user = await prisma.user.findUnique({ where: { email }, select: { id: true, email: true } });

  if (!user?.email) return { ok: true };

  const token = createPasswordResetToken();
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || process.env.AUTH_URL || 'http://localhost:3000';
  const resetUrl = `${appUrl}/auth/reset-password?token=${encodeURIComponent(token)}`;

  await prisma.passwordResetToken.create({
    data: {
      userId: user.id,
      tokenHash: hashToken(token),
      expires: new Date(Date.now() + 60 * 60 * 1000),
    },
  });

  if (process.env.PASSWORD_RESET_WEBHOOK_URL) {
    await fetch(process.env.PASSWORD_RESET_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email: user.email, resetUrl }),
    });
  } else if (process.env.NODE_ENV !== 'production') {
    return { ok: true, resetUrl };
  }

  return { ok: true };
}

export async function resetPassword(_: AuthActionState, formData: FormData): Promise<AuthActionState> {
  const token = value(formData, 'token');
  const password = value(formData, 'password');
  if (!token || password.length < 8) return { error: 'resetInvalid' };

  const resetToken = await prisma.passwordResetToken.findUnique({
    where: { tokenHash: hashToken(token) },
    select: { id: true, userId: true, expires: true, usedAt: true },
  });

  if (!resetToken || resetToken.usedAt || resetToken.expires.getTime() < Date.now()) {
    return { error: 'resetInvalid' };
  }

  await prisma.$transaction([
    prisma.user.update({
      where: { id: resetToken.userId },
      data: { passwordHash: await hashPassword(password) },
    }),
    prisma.passwordResetToken.update({
      where: { id: resetToken.id },
      data: { usedAt: new Date() },
    }),
  ]);

  redirect('/auth?reset=success');
}

function identityParams() {
  return { ui_locales: toIdentityLocale(cookies().get(PREFERENCE_COOKIE_NAMES.language)?.value) };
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
  cookies().set(IDENTITY_LINK_COOKIE, session.user.id, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/api/auth',
    maxAge: 300,
  });
  await signIn(IDENTITY_PROVIDER_ID, { redirectTo: '/settings?identity=linked' }, identityParams());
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
