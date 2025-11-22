import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Trainer from "@/models/Trainer";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ trainerId: string }> }
) {
  try {
    const { trainerId } = await params;

    await connectDB();
    const trainer = await Trainer.findOne({ userId: trainerId })
      .populate({ path: "userId" })
      .populate({ path: "courses" })
      .lean()
      .catch(() => null);

    if (!trainer) {
      return NextResponse.json({ error: "Trainer not found" }, { status: 404 });
    }

    // Extract students from course enrollments
    const students: { id: any; user: any; group: any }[] = [];
    // If courses are populated, try to extract student lists (best-effort)
    if ((trainer as any).courses && Array.isArray((trainer as any).courses)) {
      for (const c of (trainer as any).courses) {
        if (c.enrollments && Array.isArray(c.enrollments)) {
          for (const enrollment of c.enrollments) {
            const student = enrollment.student || enrollment;
            const id = student._id || student.id;
            students.push({
              id,
              user: student.user || null,
              group: student.group || null,
            });
          }
        }
      }
    }
    const unique = students.filter(
      (v, i, a) => a.findIndex((t) => t.id === v.id) === i
    );

    return NextResponse.json({
      success: true,
      trainer: {
        ...(trainer as any),
        students: unique,
      },
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to fetch trainer data";
    return NextResponse.json({ error: errorMessage }, { status: 400 });
  }
}
