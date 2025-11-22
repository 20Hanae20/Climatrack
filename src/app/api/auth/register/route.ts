import { NextRequest, NextResponse } from "next/server";
import { registerUser } from "@/lib/auth-service";
import { connectDB } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const firstName = formData.get("firstName") as string;
    const lastName = formData.get("lastName") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const role = (formData.get("role") as string) || "STUDENT";
    const photoFile = formData.get("photo") as File | null;

    if (!firstName || !lastName || !email || !password) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // For STUDENT and TRAINER, photo is required
    if ((role === "STUDENT" || role === "TRAINER") && !photoFile) {
      return NextResponse.json(
        { error: "Photo is required for students and trainers" },
        { status: 400 }
      );
    }

    await connectDB();
    const { user, token } = await registerUser({
      firstName,
      lastName,
      email,
      password,
      role: role as "STUDENT" | "TRAINER" | "ADMIN",
      photo: photoFile,
    });

    return NextResponse.json({
      success: true,
      user: {
        id: (user._id && user._id.toString()) || user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
      },
      token,
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Registration failed";
    return NextResponse.json({ error: errorMessage }, { status: 400 });
  }
}
