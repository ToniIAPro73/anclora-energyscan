import { blockedNewSignInMethod, confirmedEmail, providerProvesEmail } from '@/lib/auth/email-proof';
import { confirmEmail, resolveEmailConfirmed, sendPasswordResetEmail } from '@/lib/account-email';
import { authConfig } from '@/auth.config';
import { prisma } from '@/lib/prisma';
import { sendAccountLinkEmail } from '@/lib/email';
import { hashToken } from '@/lib/password';

jest.mock('next-auth', () => ({ __esModule: true, default: () => ({ auth: jest.fn() }) }));
jest.mock('@/lib/email', () => ({ getAppUrl: () => 'https://app.test', sendAccountLinkEmail: jest.fn() }));
jest.mock('@/lib/prisma', () => ({
  prisma: {
    user: { findUnique: jest.fn(), findFirst: jest.fn(), update: jest.fn() },
    verificationToken: { deleteMany: jest.fn() },
    passwordResetToken: { findFirst: jest.fn(), create: jest.fn(), update: jest.fn() },
  },
}));

const db = prisma as unknown as Record<string, Record<string, jest.Mock>>;
const send = sendAccountLinkEmail as jest.Mock;

const session = (token: Record<string, unknown>) =>
  (authConfig.callbacks.session as unknown as (input: unknown) => { user: { isAdmin?: boolean; emailConfirmed?: boolean; email: string } })({
    session: { user: { email: 'admin@example.com' } },
    token: { sub: 'u1', ...token },
  });

describe('an address grants privileges only once proven', () => {
  const previous = process.env.ADMIN_USER_IDS;
  beforeAll(() => { process.env.ADMIN_USER_IDS = 'u1'; });
  afterAll(() => { process.env.ADMIN_USER_IDS = previous; });
  beforeEach(() => jest.clearAllMocks());

  it('denies admin to a granted but unverified session, including tokens issued before the rule', () => {
    expect(session({}).user.isAdmin).toBe(false);
    expect(session({ isAdmin: true }).user.isAdmin).toBe(false);
    expect(confirmedEmail(session({}))).toBeNull();
  });

  it('grants admin to a granted account with a verified address', () => {
    expect(session({ emailConfirmed: true }).user.isAdmin).toBe(true);
  });

  it('never grants admin to another account holding the same address', () => {
    expect(session({ sub: 'intruder', emailConfirmed: true }).user.isAdmin).toBe(false);
  });

  it('accepts a provider proof only for the same verified address', () => {
    const profile = { email: 'A@example.com', email_verified: true };
    expect(providerProvesEmail('google', profile, 'a@example.com')).toBe(true);
    expect(providerProvesEmail('anclora-identity', profile, 'a@example.com')).toBe(true);
    expect(providerProvesEmail('anclora-identity', profile, 'b@example.com')).toBe(false);
    expect(providerProvesEmail('google', { ...profile, email_verified: false }, 'a@example.com')).toBe(false);
    expect(providerProvesEmail('github', profile, 'a@example.com')).toBe(false);
  });

  it('never attaches an unproven provider to the signed-in account', () => {
    const session = { user: { email: 'a@example.com', emailConfirmed: true } };
    const other = { email: 'other@example.com', email_verified: true };
    expect(blockedNewSignInMethod('google', other, session)).toBe('/auth?error=AccessDenied');
    expect(blockedNewSignInMethod('github', { email: 'a@example.com' }, session)).toBe('/auth?error=AccessDenied');
    expect(blockedNewSignInMethod('google', { email: 'a@example.com', email_verified: true }, session)).toBeNull();
    expect(blockedNewSignInMethod('anclora-identity', other, { user: { email: 'a@example.com' } })).toBe('/auth/verify-email');
    expect(blockedNewSignInMethod('google', other, null)).toBeNull();
  });

  it('does not verify a password sign-in', async () => {
    db.user.findUnique.mockResolvedValue({ email: 'a@example.com', emailVerified: null });
    await expect(resolveEmailConfirmed('u1', 'credentials', undefined)).resolves.toBe(false);
    expect(db.user.update).not.toHaveBeenCalled();
  });

  it('binds the confirmation token to the signed-in account', async () => {
    db.verificationToken.deleteMany.mockResolvedValue({ count: 0 });
    await expect(confirmEmail('u2', 'b@example.com', 'someone-elses-token')).resolves.toBe(false);
    expect(db.verificationToken.deleteMany.mock.calls[0][0].where).toMatchObject({ identifier: 'verify:u2:b@example.com', token: hashToken('someone-elses-token') });
    expect(db.user.update).not.toHaveBeenCalled();
  });

  it('emails a reset link and releases it if delivery fails', async () => {
    db.user.findFirst.mockResolvedValue({ id: 'u1', email: 'a@example.com' });
    db.passwordResetToken.findFirst.mockResolvedValue(null);
    db.passwordResetToken.create.mockResolvedValue({ id: 't1' });
    send.mockResolvedValue({ ok: false });
    await sendPasswordResetEmail('a@example.com', 'es');
    expect(send.mock.calls[0][3]).toMatch(/^https:\/\/app\.test\/auth\/reset-password\?token=/);
    expect(db.passwordResetToken.update).toHaveBeenCalled();
  });

  it('sends nothing for unknown accounts or repeated requests', async () => {
    db.user.findFirst.mockResolvedValueOnce(null);
    await sendPasswordResetEmail('nobody@example.com', 'es');
    db.user.findFirst.mockResolvedValue({ id: 'u1', email: 'a@example.com' });
    db.passwordResetToken.findFirst.mockResolvedValue({ expires: new Date(Date.now() + 60 * 60 * 1000) });
    await sendPasswordResetEmail('a@example.com', 'es');
    expect(send).not.toHaveBeenCalled();
  });
});
