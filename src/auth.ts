import { getCredentialStamp, isSessionCurrent } from '@/lib/auth/session-validity';
import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import GitHub from 'next-auth/providers/github';
import Google from 'next-auth/providers/google';
import { PrismaAdapter } from '@auth/prisma-adapter';
import { prisma } from '@/lib/prisma';
import { verifyPassword } from '@/lib/password';
import { getOAuthEnv } from '@/lib/auth-env';
import { isAdmin } from '@/lib/is-admin';
import { cookies } from 'next/headers';
import { lightAuth } from '@/auth.config';
import { getIdentityEnv, getIdentityLogoutUrl, IDENTITY_LINK_COOKIE, IDENTITY_PROVIDER_ID } from '@/lib/identity';
import { authorizeIdentitySignIn } from '@/lib/identity-access';
import { attachIdentityForLinkIntent, logIdentityLinkEvent } from '@/lib/identity-link';
import { readIdentityLinkIntent } from '@/lib/identity-link-intent';
import { blockedNewSignInMethod } from '@/lib/auth/email-proof';
import { resolveEmailConfirmed } from '@/lib/account-email';

const oauth = getOAuthEnv();
const identity = getIdentityEnv();

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  secret: process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET || (!process.env.VERCEL ? 'local-development-only-auth-secret' : undefined),
  session: { strategy: 'jwt' },
  pages: {
    signIn: '/auth',
    error: '/auth',
  },
  providers: [
    identity.enabled
      ? {
          id: IDENTITY_PROVIDER_ID,
          name: 'Anclora Identity',
          type: 'oidc' as const,
          issuer: identity.issuer,
          clientId: identity.clientId,
          clientSecret: identity.clientSecret,
          client: { token_endpoint_auth_method: 'client_secret_basic' },
          authorization: { params: { scope: 'openid profile email' } },
          checks: ['pkce', 'state', 'nonce'],
          // Identity serves profile and e-mail claims from userinfo, not from the ID token.
          idToken: false,
          profile: (claims: { sub: string; name?: string; email?: string }) => ({
            id: claims.sub,
            name: claims.name ?? null,
            email: claims.email?.toLowerCase() ?? null,
            image: null,
          }),
          // Only the subject link is persisted: EnergyScan never needs Identity's tokens again.
          account: () => ({}),
        }
      : null,
    oauth.google.enabled
      ? Google({
          clientId: oauth.google.clientId!,
          clientSecret: oauth.google.clientSecret!,
        })
      : null,
    oauth.github.enabled
      ? GitHub({
          clientId: oauth.github.clientId!,
          clientSecret: oauth.github.clientSecret!,
        })
      : null,
    Credentials({
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const email = typeof credentials?.email === 'string' ? credentials.email.trim().toLowerCase() : '';
        const password = typeof credentials?.password === 'string' ? credentials.password : '';
        if (!email || !password) return null;

        const user = await prisma.user.findUnique({
          where: { email },
          select: { id: true, name: true, email: true, image: true, passwordHash: true },
        });

        if (!user || !(await verifyPassword(password, user.passwordHash))) return null;
        return {
          id: user.id,
          name: user.name,
          email: user.email,
          image: user.image,
        };
      },
    }),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ].filter(Boolean) as any[],
  events: {
    async linkAccount({ user, account }) {
      if (account.provider === IDENTITY_PROVIDER_ID && user.id) await logIdentityLinkEvent('identity_linked', user.id);
    },
  },
  callbacks: {
    async signIn({ account, profile }) {
      if (!account || account.provider === 'credentials') return true;
      const session = await lightAuth().catch(() => null);
      const blocked = session?.user?.id ? blockedNewSignInMethod(account.provider, profile, session) : null;
      if (blocked) {
        const linked = await prisma.account.findUnique({
          where: { provider_providerAccountId: { provider: account.provider, providerAccountId: account.providerAccountId } },
          select: { userId: true },
        });
        if (!linked) return blocked;
      }
      if (account.provider !== IDENTITY_PROVIDER_ID) return true;
      const linkIntent = readIdentityLinkIntent(cookies().get(IDENTITY_LINK_COOKIE)?.value);
      const linkIntentUserId = linkIntent?.userId;
      const authorization = await authorizeIdentitySignIn({
        subject: account.providerAccountId,
        email: profile?.email,
        emailVerified: profile?.email_verified,
        currentUserId: session?.user?.id,
        linkIntentUserId,
      });
      if (authorization !== true) return authorization;

      // Some production OIDC callbacks arrive without the local Auth.js session JWT. The
      // signed link intent is the explicit authorization minted from the authenticated action.
      if (linkIntentUserId && !session?.user?.id) {
        const linked = await attachIdentityForLinkIntent(account.providerAccountId, linkIntentUserId);
        if (!linked) return '/auth?error=OAuthAccountNotLinked';
      }
      if (linkIntentUserId) cookies().delete({ name: IDENTITY_LINK_COOKIE, path: '/api/auth' });
      return true;
    },
    async jwt({ token, user, account, profile, trigger }) {
      if (account) token.viaIdentity = account.provider === IDENTITY_PROVIDER_ID;
      if (user?.id) token.sub = user.id;
      if (account && user?.id) token.stamp = await getCredentialStamp(user.id);
      else if (!(await isSessionCurrent(token))) return null;
      if (account && user?.id) token.emailConfirmed = await resolveEmailConfirmed(user.id, account.provider, profile);
      token.isAdmin = Boolean(token.emailConfirmed && isAdmin(token.sub));
      if (trigger === 'update' && token.sub) {
        const fresh = await prisma.user.findUnique({
          where: { id: token.sub },
          select: { image: true, name: true },
        });
        if (fresh) {
          token.picture = fresh.image ?? undefined;
          token.name = fresh.name ?? undefined;
        }
      }
      return token;
    },
    session({ session, token }) {
      if (session.user && token.sub) session.user.id = token.sub;
      if (session.user && token.picture !== undefined) session.user.image = token.picture as string | null;
      if (session.user) {
        session.user.emailConfirmed = token.emailConfirmed === true;
        session.user.isAdmin = session.user.emailConfirmed && isAdmin(session.user.id);
      }
      if (session.user && token.viaIdentity) session.user.identityLogoutUrl = getIdentityLogoutUrl();
      return session;
    },
  },
});
