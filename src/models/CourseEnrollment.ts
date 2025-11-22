import mongoose, { Schema, Document } from "mongoose";

export interface ICourseEnrollment extends Document {
  studentId: mongoose.Types.ObjectId;
  courseId: mongoose.Types.ObjectId;
  enrolledAt: Date;
}

const CourseEnrollmentSchema = new Schema<ICourseEnrollment>({
  studentId: { type: Schema.Types.ObjectId, ref: "Student", required: true },
  courseId: { type: Schema.Types.ObjectId, ref: "Course", required: true },
  enrolledAt: { type: Date, default: Date.now },
});

CourseEnrollmentSchema.index({ studentId: 1, courseId: 1 }, { unique: true });

export default mongoose.models.CourseEnrollment ||
  mongoose.model<ICourseEnrollment>("CourseEnrollment", CourseEnrollmentSchema);
