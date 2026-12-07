import { getDefaultDashboardPath, getDefaultDashboardPathForSession, isAdminUser } from '@/lib/auth/roles';

describe('auth role navigation helpers', () => {
  it('grants admin only from the server-issued session flag', () => {
    expect(isAdminUser({ isAdmin: true })).toBe(true);
    expect(isAdminUser({ isAdmin: false })).toBe(false);
    expect(isAdminUser(null)).toBe(false);
  });

  it('maps roles to default dashboards', () => {
    expect(getDefaultDashboardPath('admin')).toBe('/admin');
    expect(getDefaultDashboardPath('provider')).toBe('/provider/dashboard');
    expect(getDefaultDashboardPath('professional')).toBe('/profesional/dashboard');
    expect(getDefaultDashboardPath('user')).toBe('/dashboard');
    expect(getDefaultDashboardPath('anonymous')).toBe('/auth');
  });

  it('maps admin session to admin dashboard', () => {
    expect(getDefaultDashboardPathForSession({
      expires: new Date(Date.now() + 1000).toISOString(),
      user: { id: 'u1', email: 'admin@example.com', isAdmin: true },
    })).toBe('/admin');
  });
});
