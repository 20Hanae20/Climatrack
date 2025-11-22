import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Student from "@/models/Student";
import Trainer from "@/models/Trainer";
import ChatMessage from "@/models/ChatMessage";
import CourseEnrollment from "@/models/CourseEnrollment";
import Attendance from "@/models/Attendance";

// This is a simplified chatbot endpoint
// In production, you'd integrate with OpenAI API or similar

interface ChatContext {
  userId: string;
  role: "STUDENT" | "TRAINER" | "ADMIN";
  studentId?: string;
  trainerId?: string;
}

async function generateResponse(
  message: string,
  context: ChatContext
): Promise<string> {
  // Fetch relevant data based on role and message context
  let responseContext = "";

  if (context.role === "STUDENT" && context.studentId) {
    const student = await Student.findById(context.studentId)
      .lean()
      .catch(() => null);
    const enrollments = await CourseEnrollment.find({
      studentId: context.studentId,
    })
      .populate("course")
      .lean();
    const attendances = await Attendance.find({
      studentId: context.studentId,
    }).lean();
    responseContext = `Student Context: Courses: ${
      enrollments
        .map((e) => (e as any).course?.name)
        .filter(Boolean)
        .join(", ") || "None"
    }. Attendance: ${attendances.length || 0} records.`;
  } else if (context.role === "TRAINER" && context.trainerId) {
    const trainer = await Trainer.findById(context.trainerId)
      .lean()
      .catch(() => null);
    const courses = trainer
      ? await CourseEnrollment.find({})
          .lean()
          .catch(() => [])
      : [];
    responseContext = `Trainer Context: Teaching ${
      courses.length || 0
    } courses.`;
  }

  // Generate a simple response (in production, use OpenAI or similar)
  const lowerMessage = message.toLowerCase();

  if (lowerMessage.includes("schedule") || lowerMessage.includes("course")) {
    return `Based on your profile, I can help you with your schedule. ${responseContext}`;
  } else if (
    lowerMessage.includes("attendance") ||
    lowerMessage.includes("present")
  ) {
    return `I can help you with attendance information. ${responseContext}`;
  } else if (lowerMessage.includes("absence")) {
    return "I can help you manage or inquire about absences. Please provide more details.";
  } else if (
    lowerMessage.includes("announcement") ||
    lowerMessage.includes("notification")
  ) {
    return "Let me check for any important announcements for you.";
  }

  return `I'm here to help! I can assist with: schedule information, attendance records, course details, and announcements. How can I help you today?`;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, role, message, studentId, trainerId } = body;

    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    const context: ChatContext = {
      userId,
      role,
      studentId,
      trainerId,
    };

    const response = await generateResponse(message, context);

    await connectDB();
    // Save chat message
    const chatMessage = await ChatMessage.create({
      userId,
      role,
      message,
      response,
    });

    return NextResponse.json({
      success: true,
      message: chatMessage.message,
      response: chatMessage.response,
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to process message";
    return NextResponse.json({ error: errorMessage }, { status: 400 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const userId = request.nextUrl.searchParams.get("userId");

    if (!userId) {
      return NextResponse.json(
        { error: "User ID is required" },
        { status: 400 }
      );
    }

    await connectDB();
    const messages = await ChatMessage.find({ userId })
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();

    return NextResponse.json({
      success: true,
      messages: messages.reverse(),
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to fetch messages";
    return NextResponse.json({ error: errorMessage }, { status: 400 });
  }
}
