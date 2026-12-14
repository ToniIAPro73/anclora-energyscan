export const AUTH_ERROR_MESSAGE_KEYS = {
  OAuthAccountNotLinked: 'authErrorAccountNotLinked',
  AccessDenied: 'authErrorAccessDenied',
  Configuration: 'authErrorConfiguration',
  Verification: 'authErrorVerification',
  CredentialsSignin: 'authErrorCredentialsSignin',
  OAuthCallback: 'authErrorOAuthCallback',
  OAuthSignin: 'authErrorOAuthSignin',
  IdentityEmailNotVerified: 'authErrorIdentityEmailNotVerified',
  IdentityLinkRequired: 'authErrorIdentityLinkRequired',
} as const;

export type AuthErrorMessageKey = typeof AUTH_ERROR_MESSAGE_KEYS[keyof typeof AUTH_ERROR_MESSAGE_KEYS] | 'authErrorGeneric';

export type AuthFormErrorKey =
  | 'authErrorCredentialsSignin'
  | 'authErrorGeneric'
  | 'authInvalidSignup'
  | 'authPasswordMismatch'
  | 'authAccountExists'
  | 'authRateLimited'
  | 'resetInvalid';

/** Errors that are solved from Settings once the user is signed in with their original method. */
export const LINK_FROM_SETTINGS_ERRORS: ReadonlySet<string> = new Set(['OAuthAccountNotLinked', 'IdentityLinkRequired']);

/** Codes that describe the Anclora Identity path: shown as a contextual flag next to its button, never as a block in the form. */
export const IDENTITY_NOTICE_ERRORS: ReadonlySet<string> = new Set(['IdentityEmailNotVerified', 'IdentityLinkRequired', 'OAuthAccountNotLinked', 'AccessDenied', 'OAuthCallback', 'OAuthSignin', 'Configuration']);

/** Only same-site relative paths may be used as a post-login destination. */
export function safeRelativePath(value: unknown): string | null {
  if (typeof value !== 'string' || !value.startsWith('/') || value.startsWith('//') || value.includes('\\')) return null;
  return value;
}

export function getAuthErrorMessageKey(errorCode: string | null | undefined): AuthErrorMessageKey {
  if (typeof errorCode !== 'string') return 'authErrorGeneric';
  if (!Object.prototype.hasOwnProperty.call(AUTH_ERROR_MESSAGE_KEYS, errorCode)) return 'authErrorGeneric';
  return AUTH_ERROR_MESSAGE_KEYS[errorCode as keyof typeof AUTH_ERROR_MESSAGE_KEYS];
}
