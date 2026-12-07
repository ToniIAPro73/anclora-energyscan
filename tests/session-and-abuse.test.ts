import { createHash } from 'crypto';
import { isSessionCurrent } from '@/lib/auth/session-validity';
import { allowPublicAction } from '@/lib/rate-limit';
import { isApprovedProvider } from '@/lib/provider-access';
import { prisma } from '@/lib/prisma';

jest.mock('@/lib/prisma', () => ({
  prisma: {
    user: { findUnique: jest.fn() },
    analyticsEventLog: { deleteMany: jest.fn(), create: jest.fn(), count: jest.fn() },
  },
}));

const db = prisma as unknown as Record<string, Record<string, jest.Mock>>;
const stamp = (value: string) => createHash('sha256').update(value).digest('hex').slice(0, 16);

describe('sessions and public abuse protection', () => {
  beforeEach(() => jest.clearAllMocks());

  it('rejects sessions issued before a password change, unstamped ones and deleted accounts', async () => {
    db.user.findUnique.mockResolvedValue({ passwordHash: 'new-hash' });
    await expect(isSessionCurrent({ sub: 'u1', stamp: stamp('new-hash') })).resolves.toBe(true);
    await expect(isSessionCurrent({ sub: 'u1', stamp: stamp('old-hash') })).resolves.toBe(false);
    await expect(isSessionCurrent({ sub: 'u1' })).resolves.toBe(false);
    db.user.findUnique.mockResolvedValue(null);
    await expect(isSessionCurrent({ sub: 'u1', stamp: stamp('') })).resolves.toBe(false);
  });

  it('limits a client per hour without storing its address', async () => {
    const headers = new Headers({ 'x-real-ip': '203.0.113.7' });
    db.analyticsEventLog.count.mockResolvedValueOnce(5).mockResolvedValueOnce(6);
    await expect(allowPublicAction('signup', headers)).resolves.toBe(true);
    await expect(allowPublicAction('signup', headers)).resolves.toBe(false);
    expect(JSON.stringify(db.analyticsEventLog.create.mock.calls)).not.toContain('203.0.113.7');
  });

  it('gives provider privileges only to approved companies', () => {
    expect(['VERIFIED', 'PREFERRED', 'EXCLUSIVE'].every(isApprovedProvider)).toBe(true);
    expect(['PENDING', 'SUSPENDED', null].some(isApprovedProvider)).toBe(false);
  });
});
