import { authorizeIdentitySignIn } from '@/lib/identity-access';
import { getIdentityLinkState } from '@/lib/identity-link';
import { getIdentityEnv, getIdentityLogoutUrl, toIdentityLocale } from '@/lib/identity';
import { prisma } from '@/lib/prisma';

jest.mock('@/lib/prisma', () => ({ prisma: { account: { findUnique: jest.fn() }, user: { findFirst: jest.fn(), findUnique: jest.fn() } } }));

const findAccount = prisma.account.findUnique as jest.Mock;
const findUser = prisma.user.findFirst as jest.Mock;
const findLinkStateUser = prisma.user.findUnique as jest.Mock;
const base = { subject: 'sub-1', email: 'person@example.com', emailVerified: true };

beforeEach(() => {
  findAccount.mockReset().mockResolvedValue(null);
  findUser.mockReset().mockResolvedValue(null);
});

describe('Anclora Identity sign-in policy', () => {
  it('admits a new verified identity directly, without invitation or approval', async () => {
    await expect(authorizeIdentitySignIn(base)).resolves.toBe(true);
  });

  it('refuses an unverified or missing e-mail', async () => {
    await expect(authorizeIdentitySignIn({ ...base, emailVerified: false })).resolves.toBe('/auth?error=IdentityEmailNotVerified');
    await expect(authorizeIdentitySignIn({ ...base, email: undefined })).resolves.toBe('/auth?error=IdentityEmailNotVerified');
  });

  it('never links an existing account by e-mail match', async () => {
    findUser.mockResolvedValue({ id: 'local-user' });
    await expect(authorizeIdentitySignIn(base)).resolves.toBe('/auth?error=OAuthAccountNotLinked');
    expect(findUser).toHaveBeenCalledWith(expect.objectContaining({ where: { email: { equals: base.email, mode: 'insensitive' } } }));
  });

  it('signs in an already linked subject', async () => {
    findAccount.mockResolvedValue({ userId: 'local-user' });
    await expect(authorizeIdentitySignIn(base)).resolves.toBe(true);
  });

  it('links a signed-in user only with an explicit intent for that same user', async () => {
    await expect(authorizeIdentitySignIn({ ...base, currentUserId: 'a' })).resolves.toBe('/auth?error=IdentityLinkRequired');
    await expect(authorizeIdentitySignIn({ ...base, currentUserId: 'a', linkIntentUserId: 'b' })).resolves.toBe('/auth?error=IdentityLinkRequired');
    await expect(authorizeIdentitySignIn({ ...base, currentUserId: 'a', linkIntentUserId: 'a' })).resolves.toBe(true);
  });
});

describe('Anclora Identity unlink safety', () => {
  beforeEach(() => findLinkStateUser.mockReset());

  it('allows unlinking only when a local password remains available', async () => {
    findLinkStateUser.mockResolvedValue({ passwordHash: 'hash', accounts: [{ provider: 'anclora-identity' }] });
    await expect(getIdentityLinkState('local-user')).resolves.toEqual({ linked: true, canUnlink: true });
  });

  it('keeps Identity linked as the only sign-in method', async () => {
    findLinkStateUser.mockResolvedValue({ passwordHash: null, accounts: [{ provider: 'anclora-identity' }] });
    await expect(getIdentityLinkState('local-user')).resolves.toEqual({ linked: true, canUnlink: false });
  });

  it('does not report an unlinked user as linked', async () => {
    findLinkStateUser.mockResolvedValue({ passwordHash: 'hash', accounts: [] });
    await expect(getIdentityLinkState('local-user')).resolves.toEqual({ linked: false, canUnlink: false });
  });
});

describe('Anclora Identity configuration', () => {
  const original = { ...process.env };
  afterEach(() => { process.env = { ...original }; });

  it('stays disabled until flag, issuer and secret are all present', () => {
    process.env.ANCLORA_IDENTITY_ENABLED = 'true';
    process.env.ANCLORA_IDENTITY_ISSUER_URL = 'https://id.example.com/';
    process.env.ANCLORA_IDENTITY_CLIENT_SECRET = '';
    expect(getIdentityEnv().enabled).toBe(false);
    expect(getIdentityLogoutUrl()).toBeNull();
    process.env.ANCLORA_IDENTITY_CLIENT_SECRET = 'x'.repeat(32);
    expect(getIdentityLogoutUrl()).toBe('https://id.example.com/session/end?client_id=anclora-energyscan');
  });

  it('maps app locales onto the two Identity screens', () => {
    expect(['es', 'ca', undefined, 'en', 'de', 'fr', 'it', 'pt'].map(toIdentityLocale)).toEqual(['es', 'es', 'es', 'en', 'en', 'en', 'en', 'en']);
  });
});
