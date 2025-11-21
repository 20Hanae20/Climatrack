import { db } from "./db";
import { createToken, setTokenCookie, JWTPayload } from "./auth";
import { hashPassword, verifyPassword } from "./password";

export type UserRole = "STUDENT" | "TRAINER" | "ADMIN";

export interface RegisterPayload {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: UserRole;
  photo?: File | null;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export async function registerUser(payload: RegisterPayload) {
  const { firstName, lastName, email, password, role, photo } = payload;

  // Check if user already exists
  const existingUser = await db.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    throw new Error("User already exists");
  }

  // Hash password
  const passwordHash = await hashPassword(password);

  let photoUrl: string | undefined;
  if (photo) {
    const buffer = await photo.arrayBuffer();
    const base64 = Buffer.from(buffer).toString("base64");
    photoUrl = `data:${photo.type};base64,${base64}`;
  }

  // Create user
  const user = await db.user.create({
    data: {
      firstName,
      lastName,
      email,
      passwordHash,
      role,
      photoUrl,
    },
  });

  // Create role-specific profile
  if (role === "STUDENT") {
    await db.student.create({
      data: {
        userId: user.id,
      },
    });
  } else if (role === "TRAINER") {
    await db.trainer.create({
      data: {
        userId: user.id,
      },
    });
  }

  // Create JWT token
  const token = await createToken({
    userId: user.id,
    email: user.email,
    role: user.role as "STUDENT" | "TRAINER" | "ADMIN",
  } as JWTPayload & Record<string, string>);

  await setTokenCookie(token);

  return { user, token };
}

export async function loginUser(payload: LoginPayload) {
  const { email, password } = payload;

  // Find user
  const user = await db.user.findUnique({
    where: { email },
  });

  if (!user) {
    throw new Error("Invalid email or password");
  }

  // Verify password
  const isPasswordValid = await verifyPassword(password, user.passwordHash);

  if (!isPasswordValid) {
    throw new Error("Invalid email or password");
  }

  if (!user.isActive) {
    throw new Error("User account is inactive");
  }

  // Create JWT token
  const token = await createToken({
    userId: user.id,
    email: user.email,
    role: user.role as "STUDENT" | "TRAINER" | "ADMIN",
  } as JWTPayload & Record<string, string>);

  await setTokenCookie(token);

  return { user, token };
}
