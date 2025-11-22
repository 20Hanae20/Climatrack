import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Trainer from "@/models/Trainer";
import Course from "@/models/Course";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const search = searchParams.get("search") || "";

    const skip = (page - 1) * limit;
    await connectDB();

    const query: any = {};
    if (search) {
      query.$or = [{ subject: { $regex: search, $options: "i" } }];
    }

    const total = await Trainer.countDocuments(query);
    const trainers = await Trainer.find(query)
      .skip(skip)
      .limit(limit)
      .sort({ lastName: 1 })
      .lean();

    // Attach courses
    const trainerIds = trainers.map((t) => t._id);
    const courses = await Course.find({
      trainerId: { $in: trainerIds },
    }).lean();

    const trainersWithCourses = trainers.map((t) => ({
      ...t,
      courses: courses.filter(
        (c) => c.trainerId.toString() === t._id.toString()
      ),
    }));

    return NextResponse.json({
      teachers: trainersWithCourses,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    console.error("Error fetching teachers:", error);
    return NextResponse.json(
      { error: "Failed to fetch teachers" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { firstName, lastName, email, subject, teacherId } = body;
    if (!firstName || !lastName || !email || !subject || !teacherId)
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );

    await connectDB();
    const existing = await Trainer.findOne({
      $or: [{ email }, { _id: teacherId }],
    });
    if (existing)
      return NextResponse.json(
        { error: "Teacher with this email or teacher ID already exists" },
        { status: 409 }
      );

    const trainer = await Trainer.create({
      userId: teacherId,
      department: subject,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return NextResponse.json(trainer, { status: 201 });
  } catch (error) {
    console.error("Error creating teacher:", error);
    return NextResponse.json(
      { error: "Failed to create teacher" },
      { status: 500 }
    );
  }
}
