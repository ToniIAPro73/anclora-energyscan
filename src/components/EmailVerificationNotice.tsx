'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MailWarning, X } from 'lucide-react';
import { accountCopy } from '@/lib/account-copy';
import { toPdfLanguage } from '@/lib/preferences';
import { usePreferences } from './AppPreferencesProvider';

/** `pending` comes from the server so it is right immediately after sign-in or registration. */
export function EmailVerificationNotice({ pending }: { pending: boolean }) {
  const pathname = usePathname();
  const { selectedLanguage } = usePreferences();
  const [dismissed, setDismissed] = useState(false);
  if (!pending || dismissed || pathname?.startsWith('/auth')) return null;
  const copy = accountCopy[toPdfLanguage(selectedLanguage)];

  return (
    <aside className="surface fixed bottom-5 left-4 right-20 z-40 flex items-center gap-3 rounded-2xl border px-4 py-3 shadow-2xl sm:right-auto sm:max-w-md">
      <MailWarning className="h-5 w-5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
      <p className="text-xs leading-5 text-premium">{copy.notice}</p>
      <Link href="/auth/verify-email" className="inline-flex min-h-11 shrink-0 items-center text-xs font-bold text-[#00DC82] underline">{copy.noticeCta}</Link>
      <button type="button" onClick={() => setDismissed(true)} aria-label={copy.dismiss} className="inline-flex h-11 w-8 shrink-0 items-center justify-center text-muted">
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </aside>
  );
}
