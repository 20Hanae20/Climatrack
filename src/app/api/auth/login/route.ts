import { NextRequest, NextResponse } from "next/server";
import { loginUser } from "@/lib/auth-service";
import { connectDB } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    await connectDB();
    const { user, token } = await loginUser({ email, password });

    return NextResponse.json({
      success: true,
      user: {
        id: (user._id && user._id.toString()) || user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
        photoUrl: user.photoUrl,
      },
      token,
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Login failed";
    return NextResponse.json({ error: errorMessage }, { status: 401 });
  }
}
