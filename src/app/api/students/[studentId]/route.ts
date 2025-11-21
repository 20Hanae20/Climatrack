import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(
  request: NextRequest,
  { params }: { params: { studentId: string } }
) {
  try {
    const studentId = params.studentId;

    const student = await db.student.findUnique({
      where: { id: studentId },
      include: {
        user: true,
        courseEnrollments: {
          include: {
            course: {
              include: {
                trainer: {
                  include: {
                    user: true,
                  },
                },
              },
            },
          },
        },
        attendances: {
          orderBy: { date: "desc" },
          take: 10,
        },
      },
    });

    if (!student) {
      return NextResponse.json(
        { error: "Student not found" },
        { status: 404 }
      );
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
  { params }: { params: { studentId: string } }
) {
  try {
    const studentId = params.studentId;
    const body = await request.json();

    const student = await db.student.update({
      where: { id: studentId },
      data: body,
      include: {
        user: true,
        courseEnrollments: true,
      },
    });

    return NextResponse.json({
      success: true,
      student,
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to update student";
    return NextResponse.json({ error: errorMessage }, { status: 400 });
  }
}
