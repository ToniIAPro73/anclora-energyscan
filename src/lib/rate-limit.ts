import { createHmac } from 'crypto';
import { prisma } from '@/lib/prisma';

const HOUR_MS = 60 * 60 * 1000;

/** Vercel overwrites these headers, so a client cannot choose its own value. */
function clientAddress(headers: Headers) {
  return headers.get('x-real-ip') || headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
}

/**
 * Hourly per-client limit for anonymous public actions, shared by all instances through the existing event log.
 * Only a keyed hash of the address is stored. A storage failure never blocks a legitimate visitor.
 */
export async function allowPublicAction(action: string, headers: Headers, max = 5): Promise<boolean> {
  try {
    const secret = process.env.AUTH_SECRET || 'local-development-only-auth-secret';
    const source = `${action}:${createHmac('sha256', secret).update(clientAddress(headers)).digest('hex').slice(0, 32)}`;
    const since = new Date(Date.now() - HOUR_MS);
    await prisma.analyticsEventLog.deleteMany({ where: { event: 'rate_limit', source, createdAt: { lt: since } } });
    await prisma.analyticsEventLog.create({ data: { event: 'rate_limit', source } });
    return (await prisma.analyticsEventLog.count({ where: { event: 'rate_limit', source, createdAt: { gte: since } } })) <= max;
  } catch {
    return true;
  }
}
