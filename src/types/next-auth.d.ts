import type { DefaultSession } from 'next-auth';

declare module 'next-auth' {
  interface Session {
    user?: DefaultSession['user'] & {
      id: string;
      isAdmin?: boolean;
    emailConfirmed?: boolean;
      emailConfirmed?: boolean;
      identityLogoutUrl?: string | null;
    };
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    isAdmin?: boolean;
    viaIdentity?: boolean;
    stamp?: string | null;
  }
}
