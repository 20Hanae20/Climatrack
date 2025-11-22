import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/User";

export async function GET() {
  try {
    await connectDB();
    const users = await User.find().sort({ createdAt: -1 }).lean();

    return NextResponse.json({
      success: true,
      users,
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to fetch users";
    return NextResponse.json({ error: errorMessage }, { status: 400 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { firstName, lastName, email, role } = body;

    // Check if user exists
    await connectDB();
    const existingUser = await User.findOne({ email }).lean();
    if (existingUser)
      return NextResponse.json(
        { error: "User already exists" },
        { status: 400 }
      );
    const user = await User.create({
      firstName,
      lastName,
      email,
      role,
      passwordHash: "",
    });
    return NextResponse.json({ success: true, user }, { status: 201 });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to create user";
    return NextResponse.json({ error: errorMessage }, { status: 400 });
  }
}
