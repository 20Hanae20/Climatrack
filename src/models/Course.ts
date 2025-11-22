import mongoose, { Schema, Document } from "mongoose";

export interface ICourse extends Document {
  name: string;
  module: string;
  description?: string;
  group: string;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  room?: string;
  trainerId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const CourseSchema = new Schema<ICourse>({
  name: { type: String, required: true },
  module: { type: String, required: true },
  description: { type: String },
  group: { type: String, required: true },
  dayOfWeek: { type: String, required: true },
  startTime: { type: String, required: true },
  endTime: { type: String, required: true },
  room: { type: String },
  trainerId: { type: Schema.Types.ObjectId, ref: "Trainer", required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export default mongoose.models.Course ||
  mongoose.model<ICourse>("Course", CourseSchema);
