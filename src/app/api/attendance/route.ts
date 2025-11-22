import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Attendance from "@/models/Attendance";
import Student from "@/models/Student";
import Course from "@/models/Course";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const courseId = searchParams.get("courseId");
    const studentId = searchParams.get("studentId");
    const date = searchParams.get("date");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");

    const skip = (page - 1) * limit;

    await connectDB();

    const query: any = {};
    if (courseId) query.courseId = courseId;
    if (studentId) query.studentId = studentId;
    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);
      query.date = { $gte: startDate, $lt: endDate };
    }

    const total = await Attendance.countDocuments(query);
    const attendances = await Attendance.find(query)
      .skip(skip)
      .limit(limit)
      .sort({ date: -1 })
      .lean();

    return NextResponse.json({
      attendances,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching attendances:", error);
    return NextResponse.json(
      { error: "Failed to fetch attendances" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { studentId, courseId, status, method, notes } = body;

    if (!studentId || !courseId || !status) {
      return NextResponse.json(
        { error: "Missing required fields: studentId, courseId, status" },
        { status: 400 }
      );
    }

    // Check if attendance record already exists for this student, course, and date
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    await connectDB();

    const existingAttendance = await Attendance.findOne({
      studentId,
      courseId,
      date: { $gte: today, $lt: tomorrow },
    });

    if (existingAttendance) {
      existingAttendance.status = status;
      existingAttendance.method = method || existingAttendance.method;
      existingAttendance.checkInTime =
        status === "PRESENT" ? new Date() : existingAttendance.checkInTime;
      existingAttendance.notes = notes || existingAttendance.notes;
      existingAttendance.updatedAt = new Date();
      await existingAttendance.save();
      return NextResponse.json(existingAttendance);
    } else {
      const attendance = await Attendance.create({
        studentId,
        courseId,
        date: new Date(),
        status,
        method: method || "MANUAL",
        checkInTime: status === "PRESENT" ? new Date() : undefined,
        notes,
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      return NextResponse.json(attendance, { status: 201 });
    }
  } catch (error) {
    console.error("Error creating attendance:", error);
    return NextResponse.json(
      { error: "Failed to create attendance" },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, status, method, notes } = body;

    if (!id) {
      return NextResponse.json(
        { error: "Attendance ID is required" },
        { status: 400 }
      );
    }

    await connectDB();
    const attendance = await Attendance.findById(id);
    if (!attendance)
      return NextResponse.json(
        { error: "Attendance not found" },
        { status: 404 }
      );
    if (status) attendance.status = status;
    if (method) attendance.method = method;
    if (notes) attendance.notes = notes;
    attendance.updatedAt = new Date();
    await attendance.save();
    return NextResponse.json(attendance);
  } catch (error) {
    console.error("Error updating attendance:", error);
    return NextResponse.json(
      { error: "Failed to update attendance" },
      { status: 500 }
    );
  }
}
