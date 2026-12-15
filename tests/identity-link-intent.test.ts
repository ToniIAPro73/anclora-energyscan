import { createIdentityLinkIntent, readIdentityLinkIntent } from '@/lib/identity-link-intent';

describe('signed Identity link intent', () => {
  const originalSecret = process.env.AUTH_SECRET;

  beforeEach(() => { process.env.AUTH_SECRET = 'unit-test-secret'; });
  afterEach(() => {
    if (originalSecret === undefined) delete process.env.AUTH_SECRET;
    else process.env.AUTH_SECRET = originalSecret;
  });

  it('round-trips an intent for the requested account', () => {
    const now = 1_800_000_000_000;
    const token = createIdentityLinkIntent('account-123', now);
    expect(readIdentityLinkIntent(token, now)).toMatchObject({ userId: 'account-123', issuedAt: 1_800_000_000, expiresAt: 1_800_000_300 });
  });

  it('rejects altered, expired, malformed, and differently signed intents', () => {
    const now = 1_800_000_000_000;
    const token = createIdentityLinkIntent('account-123', now);
    expect(readIdentityLinkIntent(`${token}x`, now)).toBeNull();
    expect(readIdentityLinkIntent(token, now + 301_000)).toBeNull();
    expect(readIdentityLinkIntent('bad-token', now)).toBeNull();
    process.env.AUTH_SECRET = 'another-secret';
    expect(readIdentityLinkIntent(token, now)).toBeNull();
  });
});
