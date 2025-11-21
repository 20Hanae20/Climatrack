import { NextRequest, NextResponse } from "next/server";
import { connectDB } from '@/lib/db';
import Student from '@/models/Student';
import Trainer from '@/models/Trainer';
import Course from '@/models/Course';
import Attendance from '@/models/Attendance';

export async function GET() {
  try {
    await connectDB();
    const [students, trainers, courses, attendances] = await Promise.all([
      Student.countDocuments(),
      Trainer.countDocuments(),
      Course.countDocuments(),
      Attendance.countDocuments(),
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
