import type { DefaultSession } from "next-auth";
import type { UserRole } from "@prisma/client";

declare module "next-auth" {
  interface Session {
    user: DefaultSession["user"] & {
      id: string;
      username?: string | null;
      role: UserRole;
      companyName?: string | null;
    };
  }

  interface User {
    username?: string | null;
    role?: UserRole;
    companyName?: string | null;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    username?: string | null;
    role?: UserRole;
    companyName?: string | null;
  }
}
