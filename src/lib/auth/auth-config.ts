import bcrypt from "bcryptjs";
import { UserRole } from "@prisma/client";
import { PrismaAdapter } from "@auth/prisma-adapter";
import type { NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";

import { prisma } from "@/lib/prisma";
import { authSessionMaxAge, buildUserLookup } from "@/lib/auth/public-auth";
import { loginCredentialsSchema } from "@/lib/auth/schemas";

const providers: NextAuthConfig["providers"] = [
  Credentials({
    name: "Credenciales",
    credentials: {
      emailOrUsername: { label: "Email o usuario", type: "text" },
      password: { label: "Contrasena", type: "password" }
    },
    async authorize(credentials) {
      const parsed = loginCredentialsSchema.safeParse(credentials);

      if (!parsed.success) {
        return null;
      }

      const user = await prisma.user.findFirst({
        where: buildUserLookup(parsed.data.emailOrUsername)
      });

      if (!user?.passwordHash) {
        return null;
      }

      const passwordMatches = await bcrypt.compare(parsed.data.password, user.passwordHash);

      if (!passwordMatches) {
        return null;
      }

      return {
        id: user.id,
        name: user.name,
        email: user.email,
        image: user.image,
        username: user.username,
        role: user.role,
        companyName: user.companyName
      };
    }
  })
];

export const authConfig: NextAuthConfig = {
  adapter: PrismaAdapter(prisma),
  session: {
    strategy: "jwt",
    maxAge: authSessionMaxAge
  },
  trustHost: process.env.NODE_ENV !== "production" || process.env.AUTH_TRUST_HOST === "true",
  pages: {
    signIn: "/login",
    error: "/login"
  },
  providers,
  callbacks: {
    async jwt({ token, user }) {
      const userId =
        typeof user?.id === "string"
          ? user.id
          : typeof token.sub === "string"
            ? token.sub
            : null;

      if (!userId) {
        return token;
      }

      const dbUser = await prisma.user.findUnique({
        where: { id: userId },
        select: {
          username: true,
          role: true,
          companyName: true,
          passwordUpdatedAt: true
        }
      });

      if (!dbUser) {
        token.id = undefined;
        token.sub = undefined;
        token.username = null;
        token.role = undefined;
        token.companyName = null;
        return token;
      }

      if (
        dbUser.passwordUpdatedAt &&
        typeof token.iat === "number" &&
        token.iat * 1000 < dbUser.passwordUpdatedAt.getTime()
      ) {
        token.id = undefined;
        token.sub = undefined;
        token.username = null;
        token.role = undefined;
        token.companyName = null;
        return token;
      }

      token.id = userId;
      token.username = dbUser.username ?? null;
      token.role = dbUser.role ?? UserRole.CLIENT;
      token.companyName = dbUser.companyName ?? null;

      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = typeof token.id === "string" ? token.id : "";
        session.user.username =
          typeof token.username === "string" ? token.username : null;
        session.user.role = token.role === UserRole.ADMIN ? UserRole.ADMIN : UserRole.CLIENT;
        session.user.companyName =
          typeof token.companyName === "string" ? token.companyName : null;
      }

      return session;
    }
  }
};
