import { allowPublicAction } from '@/lib/rate-limit';
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

const schema = z.object({
  name: z.string().trim().max(120).optional(),
  email: z.string().trim().email(),
  phone: z.string().trim().max(40).optional(),
  company: z.string().trim().max(160).optional(),
  role: z.string().trim().max(120).optional(),
  message: z.string().trim().max(1000).optional(),
});

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'invalid_request' }, { status: 400 });
  if (!(await allowPublicAction('professional_request', req.headers))) {
    return NextResponse.json({ error: 'too_many_requests' }, { status: 429 });
  }
  const email = parsed.data.email.toLowerCase();
  const existing = await prisma.professionalAccessRequest.findFirst({
    where: { email },
    orderBy: { createdAt: 'desc' },
  });
  if (existing) {
    return NextResponse.json({
      ok: true,
      duplicate: true,
    });
  }
  const request = await prisma.professionalAccessRequest.create({ data: { ...parsed.data, email } });
  return NextResponse.json({ ok: true, id: request.id, status: request.status });
}
