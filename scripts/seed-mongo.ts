import { connectDB } from "../src/lib/db";
import mongoose from "mongoose";
import User from "../src/models/User";
import Student from "../src/models/Student";
import Trainer from "../src/models/Trainer";
import Course from "../src/models/Course";
import Attendance from "../src/models/Attendance";

async function seed() {
  await connectDB();

  // Clear existing
  await Promise.all([
    User.deleteMany({}),
    Student.deleteMany({}),
    Trainer.deleteMany({}),
    Course.deleteMany({}),
    Attendance.deleteMany({}),
  ]);

  const admin = await User.create({
    firstName: "Admin",
    lastName: "User",
    email: "admin@example.com",
    passwordHash: "admin-pass-hash",
    role: "ADMIN",
    isActive: true,
  });

  const trainerUser = await User.create({
    firstName: "Jane",
    lastName: "Teacher",
    email: "jane.teacher@example.com",
    passwordHash: "trainer-pass",
    role: "TRAINER",
  });

  const trainer = await Trainer.create({
    userId: trainerUser._id,
    department: "Web",
    specialization: "React",
  });

  const studentUser = await User.create({
    firstName: "John",
    lastName: "Student",
    email: "john.student@example.com",
    passwordHash: "student-pass",
    role: "STUDENT",
  });

  const student = await Student.create({
    userId: studentUser._id,
    enrollmentId: "S1001",
    group: "G1",
  });

  const course = await Course.create({
    name: "Intro to React",
    module: "React",
    description: "Basics of React",
    group: "G1",
    dayOfWeek: "Monday",
    startTime: "09:00",
    endTime: "10:30",
    room: "R1",
    trainerId: trainer._id,
  });

  await Attendance.create({
    studentId: student._id,
    courseId: course._id,
    date: new Date(),
    status: "PRESENT",
    method: "MANUAL",
  });

  console.log("MongoDB seed completed");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed error", err);
  process.exit(1);
});
