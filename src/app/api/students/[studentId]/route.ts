import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Student from "@/models/Student";
import CourseEnrollment from "@/models/CourseEnrollment";
import Attendance from "@/models/Attendance";
import Course from "@/models/Course";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ studentId: string }> }
) {
  try {
    const { studentId } = await params;

    await connectDB();
    const student = await Student.findById(studentId)
      .lean()
      .catch(() => null);
    if (!student) {
      return NextResponse.json({ error: "Student not found" }, { status: 404 });
    }
    const enrollments = await CourseEnrollment.find({ studentId })
      .populate({ path: "course", populate: { path: "trainer" } })
      .lean();
    const attendances = await Attendance.find({ studentId })
      .sort({ date: -1 })
      .limit(10)
      .lean();

    if (!student) {
      return NextResponse.json({ error: "Student not found" }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      student,
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to fetch student data";
    return NextResponse.json({ error: errorMessage }, { status: 400 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ studentId: string }> }
) {
  try {
    const { studentId } = await params;
    const body = await request.json();

    await connectDB();
    const updated = await Student.findByIdAndUpdate(studentId, body, {
      new: true,
    }).lean();
    return NextResponse.json({ success: true, student: updated });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to update student";
    return NextResponse.json({ error: errorMessage }, { status: 400 });
  }
}
