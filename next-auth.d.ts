import NextAuth, { DefaultSession } from "next-auth";

declare module "next-auth" {
  // تمديد نوع الجلسة (Session)
  interface Session {
    user: {
      id: string;
      role: string;
      tenantId: string;
    } & DefaultSession["user"];
  }

  // تمديد نوع المستخدم (User)
  interface User {
    role: string;
    tenantId: string;
  }
}

declare module "next-auth/jwt" {
  // تمديد نوع التوكن (JWT)
  interface JWT {
    role: string;
    tenantId: string;
  }
}