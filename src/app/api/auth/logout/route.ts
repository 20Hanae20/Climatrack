import { NextRequest, NextResponse } from "next/server";
import { clearTokenCookie } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    await clearTokenCookie();

    return NextResponse.json({
      success: true,
      message: "Logged out successfully",
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Logout failed";
    return NextResponse.json({ error: errorMessage }, { status: 400 });
  }
}
