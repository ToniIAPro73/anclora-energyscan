'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { resetPassword } from '../actions';
import { usePreferences } from '@/components/AppPreferencesProvider';
import { AuthErrorAlert } from '../AuthErrorAlert';

export function ResetPasswordForm({ token }: { token: string }) {
  const [state, action] = useFormState(resetPassword, {});
  const { dictionary: t } = usePreferences();

  return (
    <div className="surface border rounded-3xl p-6 shadow-2xl sm:p-8">
      <form action={action} className="space-y-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-premium">{t.resetTitle}</h1>
          <p className="mt-2 text-sm text-muted">{t.resetCopy}</p>
        </div>
        <input type="hidden" name="token" value={token} />
        <input name="password" type="password" autoComplete="new-password" required minLength={8} placeholder={t.resetNewPassword} aria-label={t.resetNewPassword} className="auth-input" />
        <SubmitButton />
        {state.error && <AuthErrorAlert message={t[state.error]} />}
      </form>
    </div>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  const { dictionary: t } = usePreferences();
  return (
    <button disabled={pending} className="h-12 w-full rounded-full bg-[#00DC82] font-heading font-bold text-[#0A0A0A] disabled:cursor-not-allowed disabled:opacity-50">
      {pending ? t.resetSaving : t.resetSubmit}
    </button>
  );
}
