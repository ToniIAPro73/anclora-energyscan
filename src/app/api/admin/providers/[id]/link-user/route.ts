import { NextResponse } from 'next/server';
import { lightAuth as auth } from '@/auth.config';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function POST(_req: Request, { params }: { params: { id: string } }) {
  const session = await auth().catch(() => null);
  if (!session?.user?.isAdmin) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 403 });
  }

  const provider = await prisma.provider.findUnique({
    where: { id: params.id },
    include: { accounts: { select: { userId: true } } },
  });
  if (!provider) return NextResponse.json({ error: 'not_found' }, { status: 404 });

  if (provider.accounts !== null) {
    return NextResponse.json({ ok: true, alreadyLinked: true });
  }

  if (!provider.email) {
    return NextResponse.json({ error: 'provider_has_no_email' }, { status: 422 });
  }

  const user = await prisma.user.findUnique({ where: { email: provider.email } });
  if (!user) {
    return NextResponse.json({ error: 'no_user_with_provider_email' }, { status: 404 });
  }

  if (!user.emailVerified) {
    return NextResponse.json({ error: 'user_email_not_verified' }, { status: 409 });
  }

  await prisma.providerAccount.create({
    data: { userId: user.id, providerId: provider.id },
  });

  return NextResponse.json({ ok: true, linked: true, userId: user.id });
}
