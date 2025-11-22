import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Course from "@/models/Course";
import Trainer from "@/models/Trainer";
import Attendance from "@/models/Attendance";
import CourseEnrollment from "@/models/CourseEnrollment";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const teacherId = searchParams.get("teacherId");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");

    const skip = (page - 1) * limit;
    await connectDB();

    const query: any = {};
    if (teacherId) query.trainerId = teacherId;

    const total = await Course.countDocuments(query);
    const courses = await Course.find(query)
      .skip(skip)
      .limit(limit)
      .sort({ name: 1 })
      .lean();

    // Attach last 5 attendances and enrollments
    const courseIds = courses.map((c) => c._id);
    const attendanceMap = await Attendance.find({
      courseId: { $in: courseIds },
    })
      .sort({ date: -1 })
      .limit(5)
      .lean();
    const enrollments = await CourseEnrollment.find({
      courseId: { $in: courseIds },
    }).lean();

    const coursesWithRelations = courses.map((c) => ({
      ...c,
      attendances: attendanceMap.filter(
        (a) => a.courseId.toString() === c._id.toString()
      ),
      enrollments: enrollments.filter(
        (e) => e.courseId.toString() === c._id.toString()
      ),
    }));

    return NextResponse.json({
      courses: coursesWithRelations,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    console.error("Error fetching courses:", error);
    return NextResponse.json(
      { error: "Failed to fetch courses" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, description, schedule, room, teacherId } = body;
    if (!name || !teacherId)
      return NextResponse.json(
        { error: "Missing required fields: name, teacherId" },
        { status: 400 }
      );

    await connectDB();
    const trainer = await Trainer.findById(teacherId);
    if (!trainer)
      return NextResponse.json({ error: "Teacher not found" }, { status: 404 });

    const course = await Course.create({
      name,
      module: description || "",
      description,
      group: "G1",
      dayOfWeek: "Monday",
      startTime: "09:00",
      endTime: "10:00",
      room,
      trainerId: trainer._id,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    return NextResponse.json(course, { status: 201 });
  } catch (error) {
    console.error("Error creating course:", error);
    return NextResponse.json(
      { error: "Failed to create course" },
      { status: 500 }
    );
  }
}
