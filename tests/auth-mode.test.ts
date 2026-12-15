import { resolveInitialAuthMode } from '@/lib/auth-mode';

describe('initial authentication mode', () => {
  it('opens local password sign-in after a successful password reset', () => {
    expect(resolveInitialAuthMode(undefined, 'success')).toBe('local-signin');
  });

  it('preserves explicit signup and local recovery routes', () => {
    expect(resolveInitialAuthMode('signup')).toBe('signup');
    expect(resolveInitialAuthMode('forgot')).toBe('forgot');
    expect(resolveInitialAuthMode('local-signin')).toBe('local-signin');
  });

  it('uses Identity as the default access route', () => {
    expect(resolveInitialAuthMode(undefined, undefined)).toBe('signin');
  });
});
