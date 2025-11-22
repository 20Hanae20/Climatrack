import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Student from "@/models/Student";
import User from "@/models/User";
import CourseEnrollment from "@/models/CourseEnrollment";
import Attendance from "@/models/Attendance";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const search = searchParams.get("search") || "";

    const skip = (page - 1) * limit;

    await connectDB();

    const query: any = {};
    if (search) {
      query.$or = [
        { _id: search },
        { enrollmentId: { $regex: search, $options: "i" } },
      ];
    }

    const total = await Student.countDocuments(query);
    const students = await Student.find(query)
      .skip(skip)
      .limit(limit)
      .sort({ lastName: 1 })
      .lean();

    // populate attendances and enrollments for each student
    const studentIds = students.map((s) => s._id);
    const attendances = await Attendance.find({
      studentId: { $in: studentIds },
    })
      .sort({ date: -1 })
      .limit(5)
      .lean();

    const enrollments = await CourseEnrollment.find({
      studentId: { $in: studentIds },
    }).lean();

    // attach small lists to students
    const studentsWithRelations = students.map((s) => ({
      ...s,
      attendances: attendances.filter(
        (a) => a.studentId.toString() === s._id.toString()
      ),
      courseEnrollments: enrollments.filter(
        (e) => e.studentId.toString() === s._id.toString()
      ),
    }));

    return NextResponse.json({
      students: studentsWithRelations,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching students:", error);
    return NextResponse.json(
      { error: "Failed to fetch students" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { firstName, lastName, email, studentId, photoUrl } = body;

    if (!firstName || !lastName || !email || !studentId) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    await connectDB();

    // Check if student with same enrollmentId already exists
    const existingStudent = await Student.findOne({
      $or: [{ enrollmentId: studentId }, { email }],
    });
    if (existingStudent) {
      return NextResponse.json(
        { error: "Student with this email or student ID already exists" },
        { status: 409 }
      );
    }

    const newStudent = await Student.create({
      enrollmentId: studentId,
      userId: undefined,
      group: undefined,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    return NextResponse.json(newStudent, { status: 201 });
  } catch (error) {
    console.error("Error creating student:", error);
    return NextResponse.json(
      { error: "Failed to create student" },
      { status: 500 }
    );
  }
}
