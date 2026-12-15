export type AuthMode = 'signin' | 'local-signin' | 'signup' | 'forgot';

export function resolveInitialAuthMode(mode?: string, reset?: string): AuthMode {
  if (reset === 'success') return 'local-signin';
  if (mode === 'signup' || mode === 'forgot' || mode === 'local-signin') return mode;
  return 'signin';
}
