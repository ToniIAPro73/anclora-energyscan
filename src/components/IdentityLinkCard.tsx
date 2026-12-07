'use client';

import { ShieldCheck } from 'lucide-react';
import { linkIdentity, unlinkIdentity } from '@/app/auth/actions';
import { usePreferences } from './AppPreferencesProvider';

export type IdentityLinkProps = { linked: boolean; canUnlink: boolean };

export function IdentityLinkCard({ linked, canUnlink }: IdentityLinkProps) {
  const { dictionary: t } = usePreferences();
  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-5" aria-labelledby="identity-link-title">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 id="identity-link-title" className="flex items-center gap-2 font-heading text-lg font-bold text-premium">
            <ShieldCheck className="h-5 w-5 shrink-0 text-[#00DC82]" aria-hidden="true" />
            {t.identityCardTitle}
            {linked && (
              <span className="rounded-full border border-[#00DC82]/35 bg-[#00DC82]/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-[#00DC82]">
                {t.identityLinked}
              </span>
            )}
          </h2>
          <p className="mt-1 text-xs leading-5 text-muted">{t.identityCardCopy}</p>
          {linked && !canUnlink && <p className="mt-1 text-xs leading-5 text-muted">{t.identityUnlinkBlocked}</p>}
        </div>
        {!linked ? (
          <form action={linkIdentity} className="shrink-0">
            <button className="auth-identity min-h-11 w-full rounded-2xl border px-4 text-sm font-bold">{t.identityLink}</button>
          </form>
        ) : canUnlink ? (
          <form action={unlinkIdentity} className="shrink-0">
            <button className="auth-social min-h-11 w-full rounded-2xl border px-4 text-sm font-bold text-premium">{t.identityUnlink}</button>
          </form>
        ) : null}
      </div>
    </section>
  );
}
