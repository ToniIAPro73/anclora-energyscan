import { NextResponse } from 'next/server';
import { lightAuth } from './auth.config';
import { isAdmin } from './lib/is-admin';

export default lightAuth((req) => {
  const { pathname } = req.nextUrl;
  const email = req.auth?.user?.email;
  const admin = Boolean(req.auth?.user?.isAdmin);

  if (pathname === '/') {
    if (admin) {
      return NextResponse.redirect(new URL('/admin', req.nextUrl));
    }
    return NextResponse.next();
  }

  if (pathname.startsWith('/admin')) {
    if (!email) {
      const signInUrl = new URL('/auth', req.nextUrl);
      signInUrl.searchParams.set('callbackUrl', pathname);
      return NextResponse.redirect(signInUrl);
    }
    if (!admin) {
      // An allow-listed address still has to prove ownership: send it to do so instead of a bare 403.
      if (isAdmin(req.auth?.user?.id) && !req.auth?.user?.emailConfirmed) return NextResponse.redirect(new URL('/auth/verify-email', req.nextUrl));
      return NextResponse.json({ error: 'forbidden' }, { status: 403 });
    }
    return NextResponse.next();
  }

  if ((pathname.startsWith('/provider/dashboard') || pathname.startsWith('/provider/leads') || pathname.startsWith('/provider/billing') || pathname.startsWith('/profesional/dashboard')) && !email) {
    const signInUrl = new URL('/auth', req.nextUrl);
    signInUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(signInUrl);
  }

  if (pathname === '/dashboard' && admin) {
    return NextResponse.redirect(new URL('/admin', req.nextUrl));
  }

  if (!email && pathname === '/dashboard') {
    const signInUrl = new URL('/auth', req.nextUrl);
    signInUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(signInUrl);
  }

  if (!email) {
    return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  }
  return NextResponse.next();
});

export const config = {
  matcher: ['/', '/admin/:path*', '/dashboard', '/provider/dashboard', '/provider/leads', '/provider/billing', '/profesional/dashboard'],
};
