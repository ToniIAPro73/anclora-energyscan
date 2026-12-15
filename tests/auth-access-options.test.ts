import { getIdentityAuthorizationParams } from '@/lib/identity';
import { extendedDictionaries } from '@/lib/i18n-extended';

describe('EnergyScan open access options', () => {
  it.each(Object.entries(extendedDictionaries))('labels local and Identity recovery clearly in %s', (_locale, dictionary) => {
    expect(dictionary.authLocalPasswordRecovery).toBeTruthy();
    expect(dictionary.authIdentityPasswordRecovery).toBeTruthy();
    expect(dictionary.authLocalPasswordRecovery).not.toBe(dictionary.authIdentityPasswordRecovery);
  });

  it.each(Object.entries(extendedDictionaries))('labels local password sign-in and reset confirmation in %s', (_locale, dictionary) => {
    expect(dictionary.authLocalPasswordSignIn).toBeTruthy();
    expect(dictionary.authPasswordResetSuccess).toBeTruthy();
  });

  it('requests fresh Identity authentication only when linking an account', () => {
    expect(getIdentityAuthorizationParams('es')).toEqual({ ui_locales: 'es' });
    expect(getIdentityAuthorizationParams('de', true)).toEqual({ ui_locales: 'en', prompt: 'login' });
  });
});
