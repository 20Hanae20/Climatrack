import mongoose, { Schema, Document } from "mongoose";

export interface ISchedule extends Document {
  uploadedBy: mongoose.Types.ObjectId;
  fileName: string;
  fileType: string;
  fileUrl: string;
  extractedData?: string;
  deployedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const ScheduleSchema = new Schema<ISchedule>({
  uploadedBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
  fileName: { type: String, required: true },
  fileType: { type: String, required: true },
  fileUrl: { type: String, required: true },
  extractedData: { type: String },
  deployedAt: { type: Date },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export default mongoose.models.Schedule ||
  mongoose.model<ISchedule>("Schedule", ScheduleSchema);
