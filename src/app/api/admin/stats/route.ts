import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const [students, trainers, courses, attendances] = await Promise.all([
      db.student.count(),
      db.trainer.count(),
      db.course.count(),
      db.attendance.count(),
    ]);

    return NextResponse.json({
      totalStudents: students,
      totalTrainers: trainers,
      totalCourses: courses,
      totalAttendances: attendances,
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to fetch stats";
    return NextResponse.json({ error: errorMessage }, { status: 400 });
  }
}
