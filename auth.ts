import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { z } from 'zod';
import bcrypt from 'bcryptjs';
import { sql } from '@vercel/postgres';
import { authConfig } from './auth.config';

type AuthUser = {
  id: string;
  name: string | null;
  email: string;
  passwordHash: string;
};

async function getUserByEmail(email: string): Promise<AuthUser | null> {
  if (process.env.POSTGRES_URL) {
    try {
      const { rows } = await sql`
        SELECT id::text AS id, name, email, password_hash AS "passwordHash"
        FROM users
        WHERE LOWER(email) = LOWER(${email})
        LIMIT 1
      `;
      const user = rows[0] as Partial<AuthUser> | undefined;
      if (user?.id && user.email && user.passwordHash) {
        return {
          id: user.id,
          name: typeof user.name === 'string' ? user.name : null,
          email: user.email,
          passwordHash: user.passwordHash,
        };
      }
    } catch (error) {
      if (!(error instanceof Error && error.message.includes('relation "users" does not exist'))) {
        throw error;
      }
    }
  }

  const environmentEmail = process.env.AUTH_EMAIL?.trim().toLowerCase();
  const passwordHash = process.env.AUTH_PASSWORD_HASH;
  if (!environmentEmail || !passwordHash || environmentEmail !== email.trim().toLowerCase()) {
    return null;
  }

  return {
    id: 'environment-user',
    name: process.env.AUTH_NAME?.trim() || 'Portfolio Owner',
    email,
    passwordHash,
  };
}

export const { auth, signIn, signOut, handlers } = NextAuth({
  ...authConfig,
  secret: process.env.AUTH_SECRET ?? process.env.BETTER_AUTH_SECRET,
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsed = z
          .object({ email: z.string().email(), password: z.string().min(6) })
          .safeParse(credentials);

        if (!parsed.success) return null;

        const { email, password } = parsed.data;
        const user = await getUserByEmail(email);
        if (!user) return null;

        const passwordsMatch = await bcrypt.compare(password, user.passwordHash);
        if (passwordsMatch) {
          return {
            id: user.id,
            name: user.name,
            email: user.email,
          };
        }

        return null;
      },
    }),
  ],
});
