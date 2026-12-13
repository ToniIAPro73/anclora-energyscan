import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { AuthErrorAlert } from '@/app/auth/AuthErrorAlert';
import { getAuthErrorMessageKey } from '@/lib/auth-errors';
import { dictionaries } from '@/lib/i18n';

describe('Auth error messages', () => {
  it.each([
    ['OAuthAccountNotLinked', 'authErrorAccountNotLinked'],
    ['AccessDenied', 'authErrorAccessDenied'],
    ['Configuration', 'authErrorConfiguration'],
    ['Verification', 'authErrorVerification'],
    ['CredentialsSignin', 'authErrorCredentialsSignin'],
    ['OAuthCallback', 'authErrorOAuthCallback'],
    ['OAuthSignin', 'authErrorOAuthSignin'],
    ['IdentityEmailNotVerified', 'authErrorIdentityEmailNotVerified'],
    ['IdentityLinkRequired', 'authErrorIdentityLinkRequired'],
  ])('maps %s to its translated message key', (code, key) => {
    expect(getAuthErrorMessageKey(code)).toBe(key);
    expect(dictionaries.es[key as keyof typeof dictionaries.es]).toBeTruthy();
    expect(dictionaries.en[key as keyof typeof dictionaries.en]).toBeTruthy();
  });

  it('uses a generic message for unknown error codes', () => {
    expect(getAuthErrorMessageKey('Foo')).toBe('authErrorGeneric');
    expect(getAuthErrorMessageKey('toString')).toBe('authErrorGeneric');
    expect(getAuthErrorMessageKey('constructor')).toBe('authErrorGeneric');
    expect(getAuthErrorMessageKey('')).toBe('authErrorGeneric');
    expect(dictionaries.es.authErrorGeneric).toBeTruthy();
    expect(dictionaries.en.authErrorGeneric).toBeTruthy();
  });

  it('uses the clear Spanish message for accounts created with another method', () => {
    expect(dictionaries.es.authErrorAccountNotLinked).toBe(
      'Ya existe una cuenta con este correo creada con otro método. Entra con el método que usaste al registrarte (por ejemplo GitHub o correo y contraseña). Después podrás vincular Anclora Identity desde Configuración.',
    );
  });

  it('renders the access error as a visible accessible alert', () => {
    const message = dictionaries.es.authErrorAccountNotLinked;
    const markup = renderToStaticMarkup(createElement(AuthErrorAlert, { message }));

    expect(markup).toContain('role="alert"');
    expect(markup).toContain(message);
  });
});

describe('Link-from-Settings guidance', () => {
  it('renders a direct Settings link only when an action is given', () => {
    const message = dictionaries.es.authErrorAccountNotLinked;
    const withLink = renderToStaticMarkup(createElement(AuthErrorAlert, { message, action: { href: '/settings', label: dictionaries.es.authErrorGoToSettings } }));
    expect(withLink).toContain('href="/settings"');
    expect(withLink).toContain('Ir a Configuración');
    expect(renderToStaticMarkup(createElement(AuthErrorAlert, { message }))).not.toContain('href=');
  });

  it('only accepts same-site relative post-login paths', async () => {
    const { safeRelativePath, LINK_FROM_SETTINGS_ERRORS } = await import('@/lib/auth-errors');
    expect(safeRelativePath('/settings')).toBe('/settings');
    for (const bad of ['//evil.test', 'https://evil.test', '/\\evil', 'settings', '', null, undefined]) expect(safeRelativePath(bad)).toBeNull();
    expect(LINK_FROM_SETTINGS_ERRORS.has('OAuthAccountNotLinked')).toBe(true);
    expect(LINK_FROM_SETTINGS_ERRORS.has('CredentialsSignin')).toBe(false);
  });
});
