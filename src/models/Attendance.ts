import mongoose, { Schema, Document } from "mongoose";

export type AttendanceStatus = "PRESENT" | "ABSENT" | "LATE" | "EXCUSED";
export type AttendanceMethod = "MANUAL" | "FACIAL_RECOGNITION" | "QR_CODE";

export interface IAttendance extends Document {
  studentId: mongoose.Types.ObjectId;
  courseId: mongoose.Types.ObjectId;
  date: Date;
  checkInTime?: Date;
  status: AttendanceStatus;
  method: AttendanceMethod;
  confidenceScore?: number;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const AttendanceSchema = new Schema<IAttendance>({
  studentId: { type: Schema.Types.ObjectId, ref: "Student", required: true },
  courseId: { type: Schema.Types.ObjectId, ref: "Course", required: true },
  date: { type: Date, required: true },
  checkInTime: { type: Date },
  status: {
    type: String,
    enum: ["PRESENT", "ABSENT", "LATE", "EXCUSED"],
    default: "ABSENT",
  },
  method: {
    type: String,
    enum: ["MANUAL", "FACIAL_RECOGNITION", "QR_CODE"],
    default: "MANUAL",
  },
  confidenceScore: { type: Number },
  notes: { type: String },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

AttendanceSchema.index(
  { studentId: 1, courseId: 1, date: 1 },
  { unique: true }
);

export default mongoose.models.Attendance ||
  mongoose.model<IAttendance>("Attendance", AttendanceSchema);
