'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useState } from 'react';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { Eye, EyeOff, GitBranch, Mail, ShieldCheck } from 'lucide-react';
import { requestPasswordReset, signInWithEmail, signInWithProvider, signUpWithEmail } from './actions';
import { usePreferences } from '@/components/AppPreferencesProvider';
import { AuthErrorAlert } from './AuthErrorAlert';
import { getAuthErrorMessageKey, IDENTITY_NOTICE_ERRORS, LINK_FROM_SETTINGS_ERRORS } from '@/lib/auth-errors';
import { StatusFlag } from '@/components/StatusFlag';
import type { AuthMode } from '@/lib/auth-mode';

type AuthFormProps = {
  googleEnabled: boolean;
  githubEnabled: boolean;
  identityEnabled: boolean;
  initialMode?: AuthMode;
  authErrorCode?: string;
  resetSucceeded?: boolean;
};

export function AuthForm({ googleEnabled, githubEnabled, identityEnabled, initialMode = 'signin', authErrorCode, resetSucceeded = false }: AuthFormProps) {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const { dictionary: t } = usePreferences();
  const [signInState, signInAction] = useFormState(signInWithEmail, {});
  const [signUpState, signUpAction] = useFormState(signUpWithEmail, {});
  const [resetState, resetAction] = useFormState(requestPasswordReset, {});
  const isPasswordSignIn = mode === 'signin' || mode === 'local-signin';
  const state = isPasswordSignIn ? signInState : mode === 'signup' ? signUpState : resetState;
  const passwordType = showPassword ? 'text' : 'password';
  const linkFromSettings = authErrorCode !== undefined && LINK_FROM_SETTINGS_ERRORS.has(authErrorCode);
  // Incidents of the Identity path are a contextual flag next to its button; the rest keep the alert of the form.
  const identityIncident = identityEnabled && authErrorCode !== undefined && IDENTITY_NOTICE_ERRORS.has(authErrorCode);
  const identityNotice = identityIncident ? t[getAuthErrorMessageKey(authErrorCode)] : undefined;

  return (
    <div className="px-6 pb-6">
      {identityEnabled && mode === 'signin' && !authErrorCode ? (
        <div className="space-y-4 pt-3">
          <form action={signInWithProvider}>
            <input type="hidden" name="provider" value="anclora-identity" />
            <IdentityButton />
          </form>
          <p className="text-center text-xs text-muted">
            {t.noAccountMsg}{' '}
            <Link className="auth-link font-semibold underline underline-offset-2" href="/signup">{t.signUp}</Link>
          </p>
          <p className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-center text-xs text-muted">
            <a className="auth-link font-semibold underline underline-offset-2" href="https://anclora-identity.anclora.com/password/recover?client_id=anclora-energyscan">{t.authIdentityPasswordRecovery}</a>
            <Link className="auth-link font-semibold underline underline-offset-2" href="/auth?mode=forgot">{t.authLocalPasswordRecovery}</Link>
          </p>
          <p className="text-center text-xs text-muted">
            <Link className="auth-link font-semibold underline underline-offset-2" href="/auth?mode=local-signin">{t.authLocalPasswordSignIn}</Link>
          </p>
        </div>
      ) : (
        <>
      {authErrorCode !== undefined && !identityIncident && <AuthErrorAlert message={t[getAuthErrorMessageKey(authErrorCode)]} action={linkFromSettings ? { href: '/settings', label: t.authErrorGoToSettings } : undefined} />}
      {resetSucceeded && mode === 'local-signin' && <p role="status" className="mx-0 mb-3 rounded-2xl border border-[#00DC82]/35 bg-[#00DC82]/10 px-4 py-3 text-center text-xs font-bold text-premium">{t.authPasswordResetSuccess}</p>}
      <form key={mode} action={mode === 'forgot' ? resetAction : isPasswordSignIn ? signInAction : signUpAction} className="space-y-2.5">
        {mode === 'forgot' && <p className="mb-3 text-center text-xs text-muted">{t.recoverCopy}</p>}

        {mode === 'signup' && <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-px w-px opacity-0" />}

        {isPasswordSignIn && linkFromSettings && <input type="hidden" name="next" value="/settings" />}
        <div className={mode === 'signup' ? 'grid gap-2.5 sm:grid-cols-2' : undefined}>
          {mode === 'signup' && (
            <Field id="name" label={t.authFieldName}>
              <input id="name" name="name" type="text" autoComplete="name" required placeholder={t.authNamePlaceholder} className="auth-input" />
            </Field>
          )}

          <Field id="email" label={t.authFieldEmail}>
            <input id="email" name="email" type="email" autoComplete="email" required placeholder={t.authEmailPlaceholder} className="auth-input" />
          </Field>
        </div>

        {mode !== 'forgot' && (
          <div className={mode === 'signup' ? 'grid gap-2.5 sm:grid-cols-2' : 'space-y-2.5'}>
            <Field id="password" label={t.authFieldPassword}>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={passwordType}
                  autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                  required
                  minLength={8}
                  placeholder="••••••••"
                  className="auth-input pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={showPassword ? t.hidePassword : t.showPassword}
                  className="absolute right-1 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-xl text-muted transition-colors hover:text-premium"
                >
                  {showPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
                </button>
              </div>
            </Field>

          {mode === 'signup' && (
            <Field id="confirmPassword" label={t.authConfirmPassword}>
              <input id="confirmPassword" name="confirmPassword" type={passwordType} autoComplete="new-password" required minLength={8} placeholder="••••••••" className="auth-input" />
            </Field>
          )}
          </div>
        )}

        {state.error && <AuthErrorAlert message={t[state.error]} />}
        {mode === 'forgot' && resetState.ok && (
          <p role="status" className="auth-box rounded-2xl border p-3 text-xs text-premium">{t.authResetOk}</p>
        )}

        <SubmitButton label={mode === 'forgot' ? t.sendLink : isPasswordSignIn ? t.signIn : t.signUp} pendingLabel={mode === 'forgot' ? t.sending : t.processing} />
      </form>

      {isPasswordSignIn && (
        <div className="mt-1.5 text-center">
          <button type="button" onClick={() => setMode('forgot')} className="auth-link text-xs">
            {t.forgotPassword}
          </button>
        </div>
      )}

      {mode === 'forgot' ? (
        <div className="mt-2 text-center">
          <button type="button" onClick={() => setMode('signin')} className="auth-link text-xs">
            {t.backToAccess}
          </button>
        </div>
      ) : mode === 'local-signin' ? (
        <div className="auth-box mt-1.5 rounded-2xl border px-4 py-2 text-center">
          <p className="text-xs text-muted">
            <Link href="/auth" className="auth-link font-semibold">{t.identityContinue}</Link>
            {' · '}
            <Link href="/signup" className="auth-link font-semibold">{t.signUp}</Link>
          </p>
        </div>
      ) : (
        <div className="auth-box mt-1.5 rounded-2xl border px-4 py-2 text-center">
          <p className="text-xs text-muted">
            {mode === 'signin' ? t.noAccountMsg : t.authHaveAccount}{' '}
            <button type="button" onClick={() => setMode(mode === 'signin' ? 'signup' : 'signin')} className="auth-link font-semibold">
              {mode === 'signin' ? t.signUp : t.signIn}
            </button>
          </p>
        </div>
      )}

      {mode !== 'forgot' && (
        <div className="mt-2.5">
          <div className="mb-1.5 flex items-center gap-3" aria-hidden="true">
            <div className="auth-rule h-px flex-1" />
            <span className="text-[10px] font-medium uppercase tracking-widest text-muted">{t.socialAccess}</span>
            <div className="auth-rule h-px flex-1" />
          </div>
          {identityEnabled && (
            <form action={signInWithProvider} className="mb-1.5">
              <input type="hidden" name="provider" value="anclora-identity" />
              <div className="ac-status-flag-anchor">
                <IdentityButton />
                {identityNotice && <StatusFlag testId="identity-flag" title={t.authErrorIdentityNoticeTitle} message={identityNotice} />}
              </div>
            </form>
          )}
          <div className="grid grid-cols-2 gap-2">
            <SocialButton provider="google" label={t.loginGoogle} icon={<Mail className="h-4 w-4" aria-hidden="true" />} enabled={googleEnabled} />
            <SocialButton provider="github" label={t.loginGithub} icon={<GitBranch className="h-4 w-4" aria-hidden="true" />} enabled={githubEnabled} />
          </div>
        </div>
      )}

      <p className="mt-1.5 text-center text-[11px] leading-snug text-muted">
        {t.acceptTermsPrefix}{' '}
        <Link href="/terms" className="auth-link underline underline-offset-2">{t.terms}</Link>{' '}
        {t.andPrivacy}{' '}
        <Link href="/privacy" className="auth-link underline underline-offset-2">{t.privacy}</Link>.
      </p>
        </>
      )}
    </div>
  );
}

function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="block text-xs font-semibold text-muted">{label}</label>
      {children}
    </div>
  );
}

function SubmitButton({ label, pendingLabel }: { label: string; pendingLabel: string }) {
  const { pending } = useFormStatus();
  return (
    <button disabled={pending} aria-busy={pending} className="h-10 w-full rounded-2xl auth-primary font-heading text-sm font-bold  transition-all hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-50">
      {pending ? pendingLabel : label}
    </button>
  );
}

function IdentityButton() {
  const { pending } = useFormStatus();
  const { dictionary: t } = usePreferences();
  return (
    <button disabled={pending} aria-busy={pending} className="auth-identity flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border px-3 text-sm font-semibold transition-colors disabled:cursor-wait disabled:opacity-70">
      <ShieldCheck size={18} aria-hidden="true" />
      {pending ? t.identityConnecting : t.identityContinue}
    </button>
  );
}

function SocialButton({ provider, label, icon, enabled }: { provider: string; label: string; icon: ReactNode; enabled: boolean }) {
  const { dictionary: t } = usePreferences();
  return (
    <form action={signInWithProvider}>
      <input type="hidden" name="provider" value={provider} />
      <button
        disabled={!enabled}
        title={enabled ? undefined : t.socialComingSoon}
        className="auth-social flex min-h-9 w-full items-center justify-center gap-2 rounded-2xl border text-xs font-bold text-premium transition-colors disabled:cursor-not-allowed disabled:opacity-50"
      >
        {icon}
        {label}
      </button>
    </form>
  );
}
