import { getProviderStatusLabel } from '../src/lib/enum-labels';
import { isAdmin } from '../src/lib/is-admin';

describe('explicit administrator grant', () => {
  const previous = process.env.ADMIN_USER_IDS;
  afterEach(() => { process.env.ADMIN_USER_IDS = previous ?? ''; });

  it('grants only the listed accounts', () => {
    process.env.ADMIN_USER_IDS = 'user_a, user_b';
    expect(isAdmin('user_b')).toBe(true);
    expect(isAdmin('user_c')).toBe(false);
  });

  it('grants nobody without a list or an account', () => {
    process.env.ADMIN_USER_IDS = '';
    expect(isAdmin('user_a')).toBe(false);
    expect(isAdmin(null)).toBe(false);
  });
});

describe('provider status labels in admin context', () => {
  it('translates PENDING in ES', () => {
    expect(getProviderStatusLabel('PENDING', 'es')).toBe('Pendiente de verificación');
  });
  it('translates VERIFIED in EN', () => {
    expect(getProviderStatusLabel('VERIFIED', 'en')).toBe('Verified');
  });
  it('translates SUSPENDED in DE', () => {
    expect(getProviderStatusLabel('SUSPENDED', 'de')).toBe('Gesperrt');
  });
  it('translates PREFERRED for admin display', () => {
    expect(getProviderStatusLabel('PREFERRED', 'es')).toBe('Preferente');
  });
});
