import { confirmedEmail } from '@/lib/auth/email-proof';
import { NextResponse } from 'next/server';
import { lightAuth as auth } from '@/auth.config';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET() {
  const session = await auth().catch(() => null);
  const email = confirmedEmail(session);
  if (!session?.user?.id || !email) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });

  const request = await prisma.professionalAccessRequest.findFirst({
    where: { email },
    orderBy: { createdAt: 'desc' },
  });

  if (!request) return NextResponse.json({ status: 'NONE' });

  return NextResponse.json({
    status: request.status,
    request: {
      id: request.id,
      createdAt: request.createdAt,
      company: request.company,
      role: request.role,
    },
  });
}
