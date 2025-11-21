import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(
  request: NextRequest,
  { params }: { params: { trainerId: string } }
) {
  try {
    const trainerId = params.trainerId;

    const trainer = await db.trainer.findUnique({
      where: { userId: trainerId },
      include: {
        user: true,
        courses: {
          include: {
            enrollments: {
              include: {
                student: {
                  include: { user: true },
                },
              },
            },
          },
        },
      },
    });

    if (!trainer) {
      return NextResponse.json(
        { error: "Trainer not found" },
        { status: 404 }
      );
    }

    // Extract students from course enrollments
    const students = trainer.courses
      .flatMap((course) =>
        course.enrollments.map((enrollment) => ({
          id: enrollment.student.id,
          user: enrollment.student.user,
          group: enrollment.student.group,
        }))
      )
      .filter(
        (v, i, a) => a.findIndex((t) => t.id === v.id) === i
      );

    return NextResponse.json({
      success: true,
      trainer: {
        ...trainer,
        students,
      },
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to fetch trainer data";
    return NextResponse.json({ error: errorMessage }, { status: 400 });
  }
}
