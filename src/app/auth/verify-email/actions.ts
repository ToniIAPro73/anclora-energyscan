'use server';

import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { auth, signOut } from '@/auth';
import { confirmEmail, sendVerificationEmail } from '@/lib/account-email';
import { PREFERENCE_COOKIE_NAMES, toPdfLanguage } from '@/lib/preferences';

export async function requestVerification() {
  const session = await auth();
  if (!session?.user?.id || !session.user.email) redirect('/auth');
  const sent = await sendVerificationEmail(session.user.id, session.user.email, toPdfLanguage(cookies().get(PREFERENCE_COOKIE_NAMES.language)?.value));
  redirect(`/auth/verify-email?${sent ? 'sent=1' : 'failed=1'}`);
}

export async function submitVerification(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id || !session.user.email) redirect('/auth');
  const token = String(formData.get('token') ?? '');
  if (!(await confirmEmail(session.user.id, session.user.email, token))) redirect('/auth/verify-email?invalid=1');
  // Permissions are read from the session issued at sign-in, so a fresh one is required.
  await signOut({ redirectTo: '/auth?verified=success' });
}

export async function restartSession() {
  await signOut({ redirectTo: '/auth' });
}
