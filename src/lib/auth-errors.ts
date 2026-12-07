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

export function getAuthErrorMessageKey(errorCode: string | null | undefined): AuthErrorMessageKey {
  if (typeof errorCode !== 'string') return 'authErrorGeneric';
  if (!Object.prototype.hasOwnProperty.call(AUTH_ERROR_MESSAGE_KEYS, errorCode)) return 'authErrorGeneric';
  return AUTH_ERROR_MESSAGE_KEYS[errorCode as keyof typeof AUTH_ERROR_MESSAGE_KEYS];
}
