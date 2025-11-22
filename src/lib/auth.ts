import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { verifyPassword } from "./password";
import { connectDB } from "./db";
import User from "@/models/User";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;
        const email = credentials.email.toLowerCase();

        // Restrict emails to OFPPT/ISTA domains
        if (!/(?:@ofppt\.ma|@ista\.ac\.ma)$/.test(email)) return null;

        await connectDB();
        const user = await User.findOne({ email }).lean();
        if (!user) return null;

        const ok = await verifyPassword(
          credentials.password,
          (user as any).passwordHash
        );
        if (!ok) return null;

        return {
          id: (user as any)._id?.toString() || (user as any).id,
          name: `${(user as any).firstName} ${(user as any).lastName}`,
          email: (user as any).email,
          role: (user as any).role,
        } as any;
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        // @ts-ignore
        token.role = (user as any).role ?? token.role;
      }
      return token;
    },
    async session({ session, token }) {
      // @ts-ignore
      (session as any).user.role = (token as any).role;
      return session;
    },
  },
  pages: {
    signIn: "/auth/login",
  },
};

export async function getServerAuthSession(req: Request) {
  // Lazy import to avoid bundling NextAuth into client
  const { getServerSession } = await import("next-auth");
  return getServerSession(req as any, new Headers() as any, authOptions as any);
}
import { jwtVerify, SignJWT } from "jose";
import { cookies } from "next/headers";

const secret = new TextEncoder().encode(
  process.env.JWT_SECRET || "your-secret-key-change-this-in-production"
);

export interface JWTPayload {
  userId: string;
  email: string;
  role: "STUDENT" | "TRAINER" | "ADMIN";
  [key: string]: string;
}

export async function createToken(payload: JWTPayload): Promise<string> {
  const token = await new SignJWT(payload as Record<string, unknown>)
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("30d")
    .sign(secret);
  return token;
}

export async function verifyToken(token: string): Promise<JWTPayload | null> {
  try {
    const verified = await jwtVerify(token, secret);
    return verified.payload as unknown as JWTPayload;
  } catch (err) {
    return null;
  }
}

export async function getSession(): Promise<JWTPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return null;
  }

  return verifyToken(token);
}

export async function setTokenCookie(token: string): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 30, // 30 days
  });
}

export async function clearTokenCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete("token");
}
