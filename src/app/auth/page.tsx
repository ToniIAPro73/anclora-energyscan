import Image from 'next/image';
import { cookies } from 'next/headers';
import { accountCopy } from '@/lib/account-copy';
import { PREFERENCE_COOKIE_NAMES, toPdfLanguage } from '@/lib/preferences';
import { AuthForm } from './AuthForm';
import { PreferenceToggles } from '@/components/PreferenceToggles';
import { getOAuthEnv } from '@/lib/auth-env';
import { getIdentityEnv } from '@/lib/identity';

export const dynamic = 'force-dynamic';

type AuthPageProps = {
  searchParams?: { error?: string | string[]; mode?: string | string[]; verified?: string | string[] };
};

export default function AuthPage({ searchParams }: AuthPageProps) {
  const oauth = getOAuthEnv();
  const authErrorCode = Array.isArray(searchParams?.error) ? searchParams.error[0] : searchParams?.error;

  return (
    <main className="auth-screen relative flex min-h-screen flex-col items-center justify-center gap-4 overflow-x-hidden p-4">
      <div className="relative z-20 flex w-full max-w-[460px] justify-end lg:absolute lg:right-6 lg:top-4 lg:w-auto">
        <PreferenceToggles compact variant="popover" />
      </div>
      <div className="relative w-full max-w-[460px]">
        <div className="auth-card min-h-[560px] rounded-3xl border backdrop-blur-xl">
          <div className="flex flex-col items-center px-8 pb-5 pt-8">
            <div className="mb-2 h-[50px] w-[50px] drop-shadow-[0_12px_24px_rgba(0,0,0,0.30)]">
              <Image src="/brand/anclora-energyscan.png" alt="" width={50} height={50} className="object-contain" priority />
            </div>
            <div className="mb-2 h-px w-[50px] bg-gradient-to-r from-transparent via-[#00DC82]/70 to-transparent" />
            <h1 className="font-heading text-sm font-bold text-premium">Anclora EnergyScan</h1>
          </div>
          {searchParams?.verified === 'success' && (
            <p role="status" className="mx-8 mb-3 rounded-2xl border border-[#00DC82]/35 bg-[#00DC82]/10 px-4 py-3 text-center text-xs font-bold text-premium">
              {accountCopy[toPdfLanguage(cookies().get(PREFERENCE_COOKIE_NAMES.language)?.value)].confirmed}
            </p>
          )}
          <div className="px-2 pb-2">
            <AuthForm
              googleEnabled={oauth.google.enabled}
              githubEnabled={oauth.github.enabled}
              identityEnabled={getIdentityEnv().enabled}
              initialMode={searchParams?.mode === 'signup' ? 'signup' : 'signin'}
              authErrorCode={authErrorCode}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
