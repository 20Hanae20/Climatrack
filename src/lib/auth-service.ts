import { connectDB } from "./db";
import User from "../models/User";
import Student from "../models/Student";
import Trainer from "../models/Trainer";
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
  await connectDB();
  const { firstName, lastName, email, password, role, photo } = payload;

  // Check if user already exists
  const existingUser = await User.findOne({ email }).lean();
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
  const created = await User.create({
    firstName,
    lastName,
    email,
    passwordHash,
    role,
    photoUrl,
  });

  // sanitize user object for returning (remove sensitive fields)
  const user = created.toObject ? created.toObject() : { ...created };
  if (user.passwordHash) delete user.passwordHash;
  if (user.__v) delete user.__v;

  // Create role-specific profile
  if (role === "STUDENT") {
    await Student.create({ userId: user._id });
  } else if (role === "TRAINER") {
    await Trainer.create({ userId: user._id });
  }

  // Create JWT token
  const token = await createToken({
    userId: user._id.toString(),
    email: user.email,
    role: user.role as "STUDENT" | "TRAINER" | "ADMIN",
  } as JWTPayload & Record<string, string>);

  await setTokenCookie(token);

  return { user, token };
}

export async function loginUser(payload: LoginPayload) {
  await connectDB();
  const { email, password } = payload;

  const user = await User.findOne({ email }).lean();
  if (!user) {
    throw new Error("Invalid email or password");
  }

  const isPasswordValid = await verifyPassword(
    password,
    (user as any).passwordHash
  );
  if (!isPasswordValid) {
    throw new Error("Invalid email or password");
  }

  if (!(user as any).isActive) {
    throw new Error("User account is inactive");
  }

  const token = await createToken({
    userId: (user as any)._id.toString(),
    email: (user as any).email,
    role: (user as any).role as "STUDENT" | "TRAINER" | "ADMIN",
  } as JWTPayload & Record<string, string>);

  // remove sensitive fields before returning
  if ((user as any).passwordHash) delete (user as any).passwordHash;
  if ((user as any).__v) delete (user as any).__v;

  await setTokenCookie(token);

  return { user, token };
}
