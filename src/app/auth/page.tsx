import Image from 'next/image';
import { cookies } from 'next/headers';
import { accountCopy } from '@/lib/account-copy';
import { PREFERENCE_COOKIE_NAMES, toPdfLanguage } from '@/lib/preferences';
import { AuthForm } from './AuthForm';
import { PreferenceToggles } from '@/components/PreferenceToggles';
import { getOAuthEnv } from '@/lib/auth-env';
import { getIdentityEnv } from '@/lib/identity';
import { resolveInitialAuthMode } from '@/lib/auth-mode';

export const dynamic = 'force-dynamic';

type AuthPageProps = {
  searchParams?: { error?: string | string[]; mode?: string | string[]; reset?: string | string[]; verified?: string | string[] };
};

export default function AuthPage({ searchParams }: AuthPageProps) {
  const oauth = getOAuthEnv();
  const authErrorCode = Array.isArray(searchParams?.error) ? searchParams.error[0] : searchParams?.error;
  const mode = Array.isArray(searchParams?.mode) ? searchParams.mode[0] : searchParams?.mode;
  const reset = Array.isArray(searchParams?.reset) ? searchParams.reset[0] : searchParams?.reset;

  return (
    <main className="auth-screen relative flex min-h-[100dvh] flex-col items-center justify-center gap-3 overflow-x-hidden p-4">
      <div className="relative z-20 flex w-full max-w-[460px] justify-end min-[1024px]:absolute min-[1024px]:right-3 min-[1024px]:top-3 min-[1024px]:w-auto min-[1280px]:right-6 min-[1280px]:top-4">
        <PreferenceToggles variant="auth" />
      </div>
      <div className="relative w-full max-w-[460px]">
        <div className="auth-card flex min-h-[560px] flex-col justify-center rounded-3xl border backdrop-blur-xl">
          <div className="auth-header flex flex-col items-center px-6 pb-3 pt-5">
            <div className="mb-2 h-[50px] w-[50px] drop-shadow-[0_12px_24px_rgba(0,0,0,0.30)]">
              <Image src="/brand/anclora-energyscan.png" alt="" width={50} height={50} className="object-contain" priority />
            </div>
            <div className="mb-1.5 h-px w-[50px] bg-gradient-to-r from-transparent via-[#00DC82]/70 to-transparent" />
            <h1 className="font-heading text-sm font-bold text-premium">Anclora EnergyScan</h1>
          </div>
          {searchParams?.verified === 'success' && (
            <p role="status" className="mx-6 mb-3 rounded-2xl border border-[#00DC82]/35 bg-[#00DC82]/10 px-4 py-3 text-center text-xs font-bold text-premium">
              {accountCopy[toPdfLanguage(cookies().get(PREFERENCE_COOKIE_NAMES.language)?.value)].confirmed}
            </p>
          )}
          <AuthForm
            googleEnabled={oauth.google.enabled}
            githubEnabled={oauth.github.enabled}
            identityEnabled={getIdentityEnv().enabled}
            initialMode={resolveInitialAuthMode(mode, reset)}
            authErrorCode={authErrorCode}
            resetSucceeded={reset === 'success'}
          />
        </div>
      </div>
    </main>
  );
}
