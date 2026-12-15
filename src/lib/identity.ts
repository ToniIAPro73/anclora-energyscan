// Anclora Identity (OIDC) relying-party configuration. Canonical "direct access" pattern:
// anclora-vault/00-governance/contracts/core/ANCLORA_IDENTITY_INTEGRATION_PATTERNS.md
export const IDENTITY_PROVIDER_ID = 'anclora-identity';
export const IDENTITY_LINK_COOKIE = 'es-identity-link';

export function getIdentityEnv() {
  const issuer = (process.env.ANCLORA_IDENTITY_ISSUER_URL || '').trim().replace(/\/+$/, '');
  const clientId = (process.env.ANCLORA_IDENTITY_CLIENT_ID || 'anclora-energyscan').trim();
  const clientSecret = (process.env.ANCLORA_IDENTITY_CLIENT_SECRET || '').trim();
  const enabled = process.env.ANCLORA_IDENTITY_ENABLED === 'true' && Boolean(issuer && clientSecret);
  return { enabled, issuer, clientId, clientSecret };
}

/** RP-initiated logout; the browser appends its own post_logout_redirect_uri. */
export function getIdentityLogoutUrl() {
  const { enabled, issuer, clientId } = getIdentityEnv();
  return enabled ? `${issuer}/session/end?client_id=${encodeURIComponent(clientId)}` : null;
}

/** Identity ships ES and EN screens only. */
export function toIdentityLocale(appLocale: string | undefined) {
  return appLocale === 'es' || appLocale === 'ca' || !appLocale ? 'es' : 'en';
}

/** Additional OIDC parameters for normal sign-in and explicit Identity linking. */
export function getIdentityAuthorizationParams(appLocale: string | undefined, requireLogin = false) {
  return {
    ui_locales: toIdentityLocale(appLocale),
    ...(requireLogin ? { prompt: 'login' } : {}),
  };
}
