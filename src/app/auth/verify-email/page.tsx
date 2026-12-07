import Link from 'next/link';
import { cookies } from 'next/headers';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import { accountCopy } from '@/lib/account-copy';
import { PREFERENCE_COOKIE_NAMES, toPdfLanguage } from '@/lib/preferences';
import { requestVerification, restartSession, submitVerification } from './actions';

export const dynamic = 'force-dynamic';

type Props = { searchParams?: { token?: string; sent?: string; failed?: string; invalid?: string } };

const primary = 'min-h-11 w-full rounded-2xl bg-[#00DC82] px-4 font-heading text-sm font-bold text-[#07140f]';
const secondary = 'auth-social inline-flex min-h-11 w-full items-center justify-center rounded-2xl border px-4 text-sm font-bold text-premium';

export default async function VerifyEmailPage({ searchParams }: Props) {
  const copy = accountCopy[toPdfLanguage(cookies().get(PREFERENCE_COOKIE_NAMES.language)?.value)];
  const session = await auth().catch(() => null);
  const user = session?.user?.id
    ? await prisma.user.findUnique({ where: { id: session.user.id }, select: { emailVerified: true } })
    : null;
  const token = typeof searchParams?.token === 'string' ? searchParams.token : '';

  let message = copy.intro;
  if (!user) message = copy.signInFirst;
  else if (user.emailVerified) message = copy.already;
  else if (searchParams?.sent) message = copy.sent;
  else if (searchParams?.failed) message = copy.sendFailed;
  else if (searchParams?.invalid) message = copy.invalid;

  return (
    <main className="auth-screen flex min-h-screen items-center justify-center p-4">
      <div className="auth-card w-full max-w-[460px] space-y-4 rounded-3xl border p-8 text-center backdrop-blur-xl">
        <h1 className="font-heading text-lg font-bold text-premium">{copy.title}</h1>
        <p role="status" className="text-sm leading-6 text-muted">{message}</p>
        {!user ? (
          <Link href="/auth" className={secondary}>{copy.signInAgain}</Link>
        ) : user.emailVerified ? (
          <form action={restartSession}><button className={primary}>{copy.signInAgain}</button></form>
        ) : (
          <>
            {token ? (
              <form action={submitVerification}>
                <input type="hidden" name="token" value={token} />
                <button className={primary}>{copy.confirm}</button>
              </form>
            ) : (
              <form action={requestVerification}><button className={primary}>{copy.send}</button></form>
            )}
            <Link href="/dashboard" className={secondary}>{copy.back}</Link>
          </>
        )}
      </div>
    </main>
  );
}
