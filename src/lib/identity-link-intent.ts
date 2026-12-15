import { createHmac, randomBytes, timingSafeEqual } from 'crypto';

const MAX_AGE_SECONDS = 300;

type IdentityLinkIntent = { userId: string; issuedAt: number; expiresAt: number; nonce: string };

function secret() {
  return process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET || (!process.env.VERCEL ? 'local-development-only-auth-secret' : '');
}

function signature(payload: string, key: string) {
  return createHmac('sha256', key).update(payload).digest('base64url');
}

export function createIdentityLinkIntent(userId: string, now = Date.now()) {
  const key = secret();
  if (!key || !userId) throw new Error('Identity link intent cannot be signed');
  const issuedAt = Math.floor(now / 1000);
  const payload = Buffer.from(JSON.stringify({
    userId,
    issuedAt,
    expiresAt: issuedAt + MAX_AGE_SECONDS,
    nonce: randomBytes(18).toString('base64url'),
  } satisfies IdentityLinkIntent)).toString('base64url');
  return `${payload}.${signature(payload, key)}`;
}

export function readIdentityLinkIntent(token: string | undefined, now = Date.now()): IdentityLinkIntent | null {
  const key = secret();
  if (!key || !token) return null;
  const [payload, providedSignature, ...extra] = token.split('.');
  if (!payload || !providedSignature || extra.length) return null;

  const expected = Buffer.from(signature(payload, key));
  const received = Buffer.from(providedSignature);
  if (expected.length !== received.length || !timingSafeEqual(expected, received)) return null;

  try {
    const intent = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as Partial<IdentityLinkIntent>;
    const nowSeconds = Math.floor(now / 1000);
    if (
      typeof intent.userId !== 'string' || !intent.userId ||
      typeof intent.issuedAt !== 'number' || typeof intent.expiresAt !== 'number' ||
      typeof intent.nonce !== 'string' || !intent.nonce ||
      intent.issuedAt > nowSeconds + 30 || intent.expiresAt <= nowSeconds ||
      intent.expiresAt <= intent.issuedAt || intent.expiresAt - intent.issuedAt > MAX_AGE_SECONDS
    ) return null;
    return intent as IdentityLinkIntent;
  } catch {
    return null;
  }
}
