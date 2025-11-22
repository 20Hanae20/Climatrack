import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import User from "@/models/User";

export async function GET(request: NextRequest) {
  try {
    const session = await getSession();

    if (!session) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    // Fetch user with role-specific data
    await connectDB();
    const user = await User.findById(session.userId)
      .lean()
      .catch(() => null);

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      user: {
        id: (user as any)?._id?.toString() || (user as any)?.id,
        firstName: (user as any)?.firstName,
        lastName: (user as any)?.lastName,
        email: (user as any)?.email,
        role: (user as any)?.role,
        photoUrl: (user as any)?.photoUrl,
        isActive: (user as any)?.isActive,
        student: (user as any)?.student || null,
        trainer: (user as any)?.trainer || null,
      },
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to get user";
    return NextResponse.json({ error: errorMessage }, { status: 400 });
  }
}
