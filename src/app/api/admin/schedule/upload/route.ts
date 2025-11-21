import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json(
        { error: "No file provided" },
        { status: 400 }
      );
    }

    const fileType = file.name.endsWith(".pdf") ? "pdf" : "excel";
    const buffer = await file.arrayBuffer();
    const base64 = Buffer.from(buffer).toString("base64");

    // In a real app, you would:
    // 1. Upload to cloud storage (S3, GCS, etc.)
    // 2. Use an AI/ML model to extract data (schedule, teachers, groups, modules)
    // 3. Parse and validate the extracted data
    // 4. Store in database

    const schedule = await db.schedule.create({
      data: {
        fileName: file.name,
        fileType,
        fileUrl: `data:application/${fileType};base64,${base64}`,
        uploadedBy: "admin", // Should be from auth context
        extractedData: JSON.stringify({
          // Simulated extracted data
          courses: [],
          trainers: [],
          groups: [],
          modules: [],
        }),
      },
    });

    return NextResponse.json(
      {
        success: true,
        schedule,
        message: "Schedule uploaded. AI is processing the file...",
      },
      { status: 201 }
    );
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to upload schedule";
    return NextResponse.json({ error: errorMessage }, { status: 400 });
  }
}

export async function GET() {
  try {
    const schedules = await db.schedule.findMany({
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({
      success: true,
      schedules,
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to fetch schedules";
    return NextResponse.json({ error: errorMessage }, { status: 400 });
  }
}
